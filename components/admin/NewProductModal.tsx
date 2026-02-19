'use client'

import { useState, useRef, useTransition } from 'react'
import { createProduto } from '@/app/actions/produtos'

export function NewProductModal() {
    const [open, setOpen] = useState(false)
    const [isPending, startTransition] = useTransition()
    const [message, setMessage] = useState<string | null>(null)
    const formRef = useRef<HTMLFormElement>(null)

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const formData = new FormData(e.currentTarget)
        setMessage(null)
        startTransition(async () => {
            const result = await createProduto(null, formData)
            if (result?.success) {
                setMessage('✓ Produto adicionado com sucesso!')
                formRef.current?.reset()
                setTimeout(() => { setOpen(false); setMessage(null) }, 1500)
            } else {
                setMessage(result?.message ?? 'Erro ao criar produto')
            }
        })
    }

    return (
        <>
            <button
                onClick={() => setOpen(true)}
                className="flex items-center gap-2 bg-[#C5A059] hover:bg-[#B8934E] text-white px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm"
            >
                <span className="text-lg leading-none">+</span> Novo Produto
            </button>

            {open && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
                    {/* Backdrop */}
                    <div
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={() => setOpen(false)}
                    />

                    {/* Modal */}
                    <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden">
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
                            <h2 className="text-lg font-serif font-bold text-stone-900">Novo Produto</h2>
                            <button
                                onClick={() => setOpen(false)}
                                className="text-stone-400 hover:text-stone-600 transition-colors text-xl leading-none"
                            >
                                ×
                            </button>
                        </div>

                        {/* Form */}
                        <form ref={formRef} onSubmit={handleSubmit} className="p-6 space-y-4">
                            <div>
                                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Nome</label>
                                <input
                                    name="nome"
                                    required
                                    placeholder="Ex: Lençol Percal 600f"
                                    className="w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059] bg-stone-50"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Categoria</label>
                                    <select
                                        name="categoria"
                                        required
                                        className="w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059] bg-stone-50"
                                    >
                                        <option value="">Selecione</option>
                                        <option value="Cama">Cama</option>
                                        <option value="Mesa">Mesa</option>
                                        <option value="Banho">Banho</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Material</label>
                                    <select
                                        name="material"
                                        required
                                        className="w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059] bg-stone-50"
                                    >
                                        <option value="">Selecione</option>
                                        <option value="Linho">Linho</option>
                                        <option value="Percal">Percal</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Valor (R$)</label>
                                <input
                                    name="valor"
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    required
                                    placeholder="0,00"
                                    className="w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059] bg-stone-50"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-wide mb-1">Imagem</label>
                                <input
                                    name="imagem"
                                    type="file"
                                    accept="image/*"
                                    className="w-full border border-stone-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#C5A059] bg-stone-50 file:mr-3 file:py-1 file:px-2 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-[#C5A059]/10 file:text-[#C5A059] hover:file:bg-[#C5A059]/20 cursor-pointer"
                                />
                            </div>

                            {message && (
                                <p className={`text-sm font-medium text-center py-2 rounded-lg ${message.startsWith('✓') ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                                    {message}
                                </p>
                            )}

                            <button
                                type="submit"
                                disabled={isPending}
                                className="w-full bg-[#C5A059] hover:bg-[#B8934E] disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors text-sm"
                            >
                                {isPending ? 'Salvando...' : 'Adicionar Produto'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}
