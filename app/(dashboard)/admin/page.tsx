import { Suspense } from 'react'
import { getAdminOrders } from '@/app/actions/pedidos'
import { getProdutos } from '@/app/actions/produtos'
import { KpiCard } from '@/components/admin/KpiCard'
import { OrderCard } from '@/components/admin/OrderCard'
import { FilterBar } from '@/components/admin/FilterBar'
import { ProductRow } from '@/components/admin/ProductRow'
import { NewProductModal } from '@/components/admin/NewProductModal'
import { formatCurrency } from '@/lib/utils'
import type { PedidoComDetalhes } from '@/lib/definitions'

type Params = { searchParams: Promise<{ status?: string }> }

export default async function AdminDashboard({ searchParams }: Params) {
    const { status: filterStatus } = await searchParams

    const [allOrders, products] = await Promise.all([
        getAdminOrders() as Promise<PedidoComDetalhes[]>,
        getProdutos(),
    ])

    // — Filter by status if param present —
    const orders: PedidoComDetalhes[] = filterStatus
        ? allOrders.filter((o) => o.status === filterStatus)
        : allOrders

    // — KPI calculations (always over all orders, not filtered) —
    const now = new Date()
    const thisMonthOrders = allOrders.filter((o) => {
        const d = new Date(o.created_at)
        return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth()
    })

    const totalPedidosMes = thisMonthOrders.length
    const naAgulha = allOrders.filter((o) => o.status === 'Em Produção').length
    const pendentes = allOrders.filter((o) => o.status === 'Pendente').length
    const faturamento = allOrders.reduce((acc, o) => acc + Number(o.total), 0)

    // — Friendly date —
    const hoje = new Date().toLocaleDateString('pt-BR', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    })

    return (
        <div className="min-h-screen bg-[#F9F7F2] pb-28">
            {/* ─── Top bar ─────────────────────────────────────── */}
            <header className="sticky top-0 z-10 bg-[#F9F7F2]/90 backdrop-blur-sm border-b border-stone-200 px-4 md:px-8 py-4 flex items-center justify-between">
                <div>
                    <h1 className="text-xl md:text-2xl font-serif font-bold text-stone-900">
                        Olá, Dona Helena 👋
                    </h1>
                    <p className="text-xs text-stone-400 capitalize">{hoje}</p>
                </div>
                <div className={`hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border ${pendentes > 5
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}>
                    <span>{pendentes > 5 ? '⚠️' : '✅'}</span>
                    {pendentes > 5 ? 'Alta Demanda' : 'Produção em Dia'}
                </div>
            </header>

            <main className="px-4 md:px-8 py-6 space-y-10 max-w-5xl mx-auto">

                {/* ─── KPIs ──────────────────────────────────────── */}
                <section>
                    <h2 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Resumo do Mês</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        <KpiCard
                            label="Total de Pedidos"
                            value={totalPedidosMes}
                            icon="📦"
                            sub="este mês"
                        />
                        <KpiCard
                            label="Na Agulha"
                            value={naAgulha}
                            icon="🧵"
                            sub="em produção"
                        />
                        <KpiCard
                            label="Pendentes"
                            value={pendentes}
                            icon="⏳"
                            sub="aguardando"
                        />
                        <KpiCard
                            label="Faturamento"
                            value={formatCurrency(faturamento)}
                            icon="💰"
                            accent
                        />
                    </div>
                </section>

                {/* ─── Fila de Bordado ───────────────────────────── */}
                <section>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                        <div>
                            <h2 className="text-lg font-serif font-bold text-stone-900">Fila de Bordado</h2>
                            <p className="text-xs text-stone-400">
                                {orders.length} pedido{orders.length !== 1 ? 's' : ''}
                                {filterStatus ? ` · filtro: ${filterStatus}` : ''}
                            </p>
                        </div>
                        <Suspense fallback={null}>
                            <FilterBar />
                        </Suspense>
                    </div>

                    {orders.length === 0 ? (
                        <div className="text-center py-16 text-stone-400">
                            <div className="text-5xl mb-3">🪡</div>
                            <p className="font-medium">Nenhum pedido encontrado</p>
                            <p className="text-sm mt-1">
                                {filterStatus ? 'Tente um filtro diferente' : 'Quando chegarem pedidos, aparecerão aqui'}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {orders.map((order) => (
                                <OrderCard key={order.id} order={order} />
                            ))}
                        </div>
                    )}
                </section>

                {/* ─── Catálogo de Produtos ──────────────────────── */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <h2 className="text-lg font-serif font-bold text-stone-900">Catálogo</h2>
                            <p className="text-xs text-stone-400">{products.length} produto{products.length !== 1 ? 's' : ''} cadastrado{products.length !== 1 ? 's' : ''}</p>
                        </div>
                        <NewProductModal />
                    </div>

                    {products.length === 0 ? (
                        <div className="text-center py-12 text-stone-400 border-2 border-dashed border-stone-200 rounded-2xl">
                            <div className="text-4xl mb-2">🛏️</div>
                            <p className="font-medium text-sm">Nenhum produto ainda</p>
                            <p className="text-xs mt-1">Clique em &quot;Novo Produto&quot; para começar</p>
                        </div>
                    ) : (
                        <div className="grid gap-2 sm:grid-cols-2">
                            {products.map((product) => (
                                <ProductRow key={product.id} product={product} />
                            ))}
                        </div>
                    )}
                </section>

            </main>
        </div>
    )
}
