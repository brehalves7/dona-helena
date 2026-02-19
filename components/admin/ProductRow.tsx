'use client'

import { useTransition } from 'react'
import Image from 'next/image'
import { deleteProduto } from '@/app/actions/produtos'
import type { Produto } from '@/lib/definitions'
import { formatCurrency } from '@/lib/utils'

export function ProductRow({ product }: { product: Produto }) {
    const [isPending, startTransition] = useTransition()

    function handleDelete() {
        if (!confirm(`Remover "${product.nome}"?`)) return
        startTransition(() => {
            deleteProduto(product.id)
        })
    }

    return (
        <div className={`flex items-center gap-4 p-3 bg-white rounded-xl border border-stone-200 hover:shadow-sm transition-all ${isPending ? 'opacity-50' : ''}`}>
            {/* Thumbnail */}
            <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-stone-100 shrink-0">
                {product.imagem_url ? (
                    <Image
                        src={product.imagem_url}
                        alt={product.nome}
                        fill
                        className="object-cover"
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl text-stone-300">🧵</div>
                )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="font-semibold text-stone-900 truncate text-sm">{product.nome}</p>
                <div className="flex gap-2 mt-0.5">
                    <span className="text-xs text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded">{product.categoria}</span>
                    <span className="text-xs text-stone-500 bg-stone-100 px-1.5 py-0.5 rounded">{product.material}</span>
                </div>
            </div>

            {/* Price */}
            <p className="font-semibold text-[#C5A059] text-sm shrink-0">{formatCurrency(product.valor)}</p>

            {/* Delete */}
            <button
                onClick={handleDelete}
                disabled={isPending}
                className="text-stone-300 hover:text-red-400 transition-colors disabled:opacity-50 p-1 shrink-0"
                title="Remover produto"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
            </button>
        </div>
    )
}
