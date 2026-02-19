'use client'

import { useState } from 'react'
import { createPedido } from '@/app/actions/pedidos'
import { Customizer } from '@/components/store/Customizer'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'
import Image from 'next/image'
import { Produto } from '@/lib/definitions'
import { useRouter } from 'next/navigation'

export default function ProductDetailClient({ product }: { product: Produto }) {
    const router = useRouter()
    const [customization, setCustomization] = useState({ customText: '', corLinha: 'Dourado' })
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleBuy = async () => {
        setIsSubmitting(true)
        // Creating a "cart" item on the fly for single product purchase flow
        const cartItem = {
            id: product.id,
            customText: customization.customText,
            corLinha: customization.corLinha,
            quantidade: 1
        }

        const formData = new FormData()
        formData.append('cartItems', JSON.stringify([cartItem]))
        formData.append('total', product.valor.toString())

        const result = await createPedido(null, formData)

        if (result?.success) {
            router.push('/meus-pedidos')
        } else {
            alert(result?.message || 'Erro ao realizar pedido. Faça login.')
            if (result?.message === 'Unauthorized') router.push('/login')
        }
        setIsSubmitting(false)
    }

    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto p-4 md:p-8">
                {/* Image Gallery */}
                <div className="relative aspect-square bg-white rounded-xl shadow-sm overflow-hidden">
                    {product.imagem_url ? (
                        <Image
                            src={product.imagem_url}
                            alt={product.nome}
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400">Sem imagem</div>
                    )}
                </div>

                {/* Details & Customizer */}
                <div className="space-y-8">
                    <div>
                        <h1 className="text-3xl font-serif font-bold text-primary">{product.nome}</h1>
                        <p className="text-lg text-gray-600 mt-1">{product.material} - {product.categoria}</p>
                        <p className="text-3xl font-bold mt-4">{formatCurrency(product.valor)}</p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm">
                        <Customizer onUpdate={setCustomization} />
                    </div>

                    <div className="flex gap-4">
                        <Button
                            size="lg"
                            className="w-full text-lg"
                            onClick={handleBuy}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Processando...' : 'Comprar Agora'}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
