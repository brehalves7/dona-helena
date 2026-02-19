import { getUserOrders } from '@/app/actions/pedidos'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { formatCurrency } from '@/lib/utils'
import Image from 'next/image'

export default async function MyOrdersPage() {
    const orders = await getUserOrders()

    return (
        <div className="min-h-screen bg-secondary/30 p-4 pb-24">
            <h1 className="text-2xl font-serif font-bold text-primary mb-6">Meus Pedidos</h1>

            <div className="space-y-4 max-w-3xl mx-auto">
                {orders.length === 0 ? (
                    <div className="text-center py-10 text-gray-500">
                        Você ainda não tem pedidos.
                    </div>
                ) : (
                    orders.map((order: any) => (
                        <Card key={order.id}>
                            <CardHeader className="flex flex-row items-center justify-between pb-2 bg-secondary/50">
                                <div>
                                    <p className="text-sm font-medium">Pedido #{order.id.slice(0, 8)}</p>
                                    <p className="text-xs text-muted-foreground">{new Date(order.created_at).toLocaleDateString()}</p>
                                </div>
                                <div className={`text-sm px-3 py-1 rounded-full ${order.status === 'Pendente' ? 'bg-orange-100 text-orange-800' :
                                        order.status === 'Em Produção' ? 'bg-blue-100 text-blue-800' :
                                            'bg-green-100 text-green-800'
                                    }`}>
                                    {order.status}
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4 space-y-4">
                                {order.itens_pedido.map((item: any) => (
                                    <div key={item.id} className="flex gap-4">
                                        <div className="relative w-16 h-16 bg-gray-100 rounded overflow-hidden flex-shrink-0">
                                            {item.produtos?.imagem_url && (
                                                <Image src={item.produtos.imagem_url} alt={item.produtos.nome} fill className="object-cover" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-medium">{item.produtos?.nome}</p>
                                            <p className="text-sm text-gray-500">Qtd: {item.quantidade}</p>
                                            {item.custom_text && (
                                                <p className="text-xs bg-secondary inline-block px-2 py-1 rounded mt-1">
                                                    Bordado: <strong>{item.custom_text}</strong> ({item.cor_linha})
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                                <div className="border-t pt-4 flex justify-between items-center font-bold">
                                    <span>Total</span>
                                    <span>{formatCurrency(order.total)}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    )
}
