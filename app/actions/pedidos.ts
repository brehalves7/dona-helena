'use server'

import { createClient } from '@/lib/supabase-server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function createPedido(prevState: any, formData: FormData) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) redirect('/login')

    // In a real app, cart items would come from a secure source or be validated
    // Here we assume they are passed as a JSON string for simplicity of the example
    const cartItemsJson = formData.get('cartItems') as string
    const total = parseFloat(formData.get('total') as string)

    if (!cartItemsJson) return { message: 'Carrinho vazio' }

    const cartItems = JSON.parse(cartItemsJson)

    // 1. Create Pedido
    const { data: pedido, error: pedidoError } = await supabase
        .from('pedidos')
        .insert({
            user_id: user.id,
            total: total,
            status: 'Pendente'
        })
        .select()
        .single()

    if (pedidoError || !pedido) {
        return { message: 'Erro ao criar pedido' }
    }

    // 2. Create Itens
    const itensToInsert = cartItems.map((item: any) => ({
        pedido_id: pedido.id,
        produto_id: item.id,
        custom_text: item.customText,
        cor_linha: item.corLinha,
        quantidade: item.quantidade
    }))

    const { error: itensError } = await supabase
        .from('itens_pedido')
        .insert(itensToInsert)

    if (itensError) {
        return { message: 'Erro ao adicionar itens ao pedido' }
    }

    revalidatePath('/meus-pedidos')
    revalidatePath('/dashboard/admin')
    return { message: 'Pedido realizado com sucesso!', success: true, pedidoId: pedido.id }
}

export async function updateOrderStatus(pedidoId: string, newStatus: string) {
    const supabase = await createClient()

    // Authorization check
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return { message: 'Unauthorized' }

    // Check if admin
    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    if (profile?.role !== 'admin') return { message: 'Unauthorized' }

    const { error } = await supabase
        .from('pedidos')
        .update({ status: newStatus })
        .eq('id', pedidoId)

    if (error) return { message: 'Erro ao atualizar status' }

    revalidatePath('/dashboard/admin')
    return { success: true }
}

// Keep legacy alias for backward compatibility
export const updateStatusBordado = updateOrderStatus

export async function getUserOrders() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return []

    const { data, error } = await supabase
        .from('pedidos')
        .select(`
            *,
            itens_pedido (
                *,
                produtos (nome, imagem_url)
            )
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

    if (error) return []
    return data
}

export async function getAdminOrders() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return []

    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    if (profile?.role !== 'admin') return []

    const { data, error } = await supabase
        .from('pedidos')
        .select(`
            *,
            profiles (full_name, email),
            itens_pedido (
                *,
                produtos (nome, categoria)
            )
        `)
        .order('created_at', { ascending: false })

    if (error) return []
    return data
}

