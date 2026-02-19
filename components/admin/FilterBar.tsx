'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { useCallback } from 'react'

const FILTERS = [
    { label: 'Todos', value: '' },
    { label: 'Pendentes', value: 'Pendente' },
    { label: 'Na Agulha', value: 'Em Produção' },
    { label: 'Finalizados', value: 'Finalizado' },
]

export function FilterBar() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const current = searchParams.get('status') ?? ''

    const setFilter = useCallback((value: string) => {
        const params = new URLSearchParams(searchParams.toString())
        if (value) {
            params.set('status', value)
        } else {
            params.delete('status')
        }
        router.push(`${pathname}?${params.toString()}`)
    }, [pathname, router, searchParams])

    return (
        <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
                <button
                    key={f.value}
                    onClick={() => setFilter(f.value)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${current === f.value
                        ? 'bg-[#C5A059] text-white border-[#C5A059] shadow-sm'
                        : 'bg-white text-stone-600 border-stone-200 hover:border-[#C5A059] hover:text-[#C5A059]'
                        }`}
                >
                    {f.label}
                </button>
            ))}
        </div>
    )
}
