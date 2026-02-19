'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, ShoppingBag, ListOrdered, User } from 'lucide-react'
import { cn } from '@/lib/utils'

export function BottomNav() {
    const pathname = usePathname()

    const links = [
        { href: '/', icon: Home, label: 'Home' },
        { href: '/catalogo', icon: ShoppingBag, label: 'Loja' },
        { href: '/meus-pedidos', icon: ListOrdered, label: 'Pedidos' },
        { href: '/perfil', icon: User, label: 'Perfil' },
    ]

    // Don't show on admin or auth pages
    if (pathname.startsWith('/admin') || pathname.startsWith('/login') || pathname.startsWith('/register') || pathname.startsWith('/dashboard')) {
        return null
    }

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border pb-safe">
            <div className="flex justify-around items-center h-16">
                {links.map(({ href, icon: Icon, label }) => {
                    const isActive = pathname === href
                    return (
                        <Link
                            key={href}
                            href={href}
                            className={cn(
                                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
                                isActive ? "text-primary" : "text-muted-foreground hover:text-primary/70"
                            )}
                        >
                            <Icon className="w-5 h-5" />
                            <span className="text-[10px] uppercase tracking-wide">{label}</span>
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}
