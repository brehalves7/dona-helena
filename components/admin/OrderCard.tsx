'use client'

import { useTransition } from 'react'
import { StatusBadge } from './StatusBadge'
import { updateOrderStatus } from '@/app/actions/pedidos'
import type { PedidoComDetalhes } from '@/lib/definitions'

export function OrderCard({ order }: { order: PedidoComDetalhes }) {
    const [isPending, startTransition] = useTransition()

    function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
        const newStatus = e.target.value
        startTransition(() => {
            updateOrderStatus(order.id, newStatus)
        })
    }

    return (
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
            {/* Gold accent top bar based on status */}
            <div className={`h-1 w-full ${order.status === 'Pendente' ? 'bg-amber-400' :
                order.status === 'Em Produção' ? 'bg-sky-400' : 'bg-emerald-400'
                }`} />

            <div className="p-4 flex flex-col md:flex-row md:items-center gap-4">

                {/* Client & Order info */}
                <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="font-mono text-xs text-stone-400 bg-stone-50 border border-stone-200 px-2 py-0.5 rounded">
                            #{order.id.slice(0, 8)}
                        </span>
                        <StatusBadge status={order.status} />
                    </div>

                    <p className="font-semibold text-stone-900 truncate">
                        {order.profiles?.full_name ?? 'Cliente desconhecido'}
                    </p>
                    <p className="text-xs text-stone-500">
                        {order.profiles?.email} · {new Date(order.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}
                    </p>
                </div>

                {/* Embroidery items */}
                <div className="flex-1 space-y-2">
                    {order.itens_pedido.map((item) => (
                        <div key={item.id} className="flex gap-2 text-sm bg-[#F9F7F2] rounded-lg px-3 py-2 border-l-2 border-[#C5A059]">
                            <div className="flex-1 min-w-0">
                                <p className="font-medium text-stone-800 truncate">
                                    {item.quantidade}× {item.produtos?.nome ?? 'Produto'}
                                </p>
                                {item.custom_text && (
                                    <p className="text-xs text-stone-500">
                                        Monograma: <span className="font-semibold text-stone-700">{item.custom_text}</span>
                                        {item.cor_linha && <> · Linha: <span className="font-semibold text-stone-700">{item.cor_linha}</span></>}
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Status selector */}
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <select
                        defaultValue={order.status}
                        onChange={handleStatusChange}
                        disabled={isPending}
                        className="flex-1 md:flex-none border border-stone-200 rounded-xl px-3 py-2 text-sm bg-white text-stone-800 focus:outline-none focus:ring-2 focus:ring-[#C5A059] disabled:opacity-50 cursor-pointer"
                    >
                        <option value="Pendente">Pendente</option>
                        <option value="Em Produção">Em Produção</option>
                        <option value="Finalizado">Finalizado</option>
                    </select>
                    {isPending && (
                        <div className="w-4 h-4 border-2 border-[#C5A059] border-t-transparent rounded-full animate-spin shrink-0" />
                    )}
                </div>
            </div>
        </div>
    )
}
