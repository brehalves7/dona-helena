import { getProdutoById } from '@/app/actions/produtos'
import { createPedido } from '@/app/actions/pedidos'
import { Customizer } from '@/components/store/Customizer'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'
import Image from 'next/image'
import { notFound } from 'next/navigation'
// import { useActionState } from 'react' // We need client component for interactivity

// We'll separate the client logic
import ProductDetailClient from './client'

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const product = await getProdutoById(id)

    if (!product) {
        notFound()
    }

    return <ProductDetailClient product={product} />
}
