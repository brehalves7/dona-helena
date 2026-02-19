'use server'

import { createClient } from '@/lib/supabase-server'
import { Produto } from '@/lib/definitions'
import { revalidatePath } from 'next/cache'

export async function getProdutos(categoria?: string) {
    const supabase = await createClient()
    let query = supabase.from('produtos').select('*').order('created_at', { ascending: false })

    if (categoria) {
        query = query.eq('categoria', categoria)
    }

    const { data, error } = await query

    if (error) {
        console.error('Error fetching products:', error)
        return []
    }

    return data as Produto[]
}

export async function getProdutoById(id: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
        .from('produtos')
        .select('*')
        .eq('id', id)
        .single()

    if (error) {
        console.error('Error fetching product:', error)
        return null
    }

    return data as Produto
}

export async function createProduto(prevState: any, formData: FormData) {
    const supabase = await createClient()

    const nome = formData.get('nome') as string
    const categoria = formData.get('categoria') as string
    const valor = parseFloat(formData.get('valor') as string)
    const material = formData.get('material') as string
    const imagem = formData.get('imagem') as File

    if (!imagem || imagem.size === 0) {
        // If no image is strictly required contextually, handle here. 
        // For luxury ecommerce, valid image is crucial.
        // But for simplicity let's assume valid file or handle error.
    }

    let publicUrl = null;

    if (imagem && imagem.size > 0) {
        const fileExt = imagem.name.split('.').pop()
        const fileName = `${Date.now()}.${fileExt}`
        const filePath = `${fileName}`

        const { error: uploadError } = await supabase.storage
            .from('produtos')
            .upload(filePath, imagem)

        if (uploadError) {
            console.error('Upload error', uploadError)
            return { message: 'Erro ao fazer upload da imagem' }
        }

        const { data } = supabase.storage.from('produtos').getPublicUrl(filePath)
        publicUrl = data.publicUrl
    }

    const { error } = await supabase.from('produtos').insert({
        nome,
        categoria,
        valor,
        material,
        imagem_url: publicUrl
    })

    if (error) {
        return { message: error.message }
    }

    revalidatePath('/catalogo')
    revalidatePath('/dashboard/admin')
    return { message: 'Produto criado com sucesso!', success: true }
}

export async function deleteProduto(id: string) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { message: 'Unauthorized' }

    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    if (profile?.role !== 'admin') return { message: 'Unauthorized' }

    const { error } = await supabase.from('produtos').delete().eq('id', id)
    if (error) return { message: error.message }

    revalidatePath('/catalogo')
    revalidatePath('/dashboard/admin')
    return { success: true }
}
