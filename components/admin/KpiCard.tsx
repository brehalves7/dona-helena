import React from 'react'

interface KpiCardProps {
    label: string
    value: string | number
    icon: string
    accent?: boolean
    sub?: string
}

export function KpiCard({ label, value, icon, accent = false, sub }: KpiCardProps) {
    return (
        <div
            className={`relative rounded-2xl p-5 flex flex-col gap-2 shadow-sm border overflow-hidden ${accent
                ? 'bg-[#C5A059] text-white border-[#B8934E]'
                : 'bg-white border-stone-200 text-stone-800'
                }`}
        >
            {/* background glow for accent */}
            {accent && (
                <div className="absolute inset-0 opacity-20 bg-gradient-to-br from-yellow-100 to-transparent pointer-events-none" />
            )}
            <div className="flex items-center justify-between">
                <span className={`text-2xl`}>{icon}</span>
                {sub && (
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${accent ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-500'}`}>
                        {sub}
                    </span>
                )}
            </div>
            <p className={`text-sm font-medium leading-tight ${accent ? 'text-white/80' : 'text-stone-500'}`}>
                {label}
            </p>
            <p className={`text-3xl font-bold font-serif leading-none ${accent ? 'text-white' : 'text-stone-900'}`}>
                {value}
            </p>
        </div>
    )
}
