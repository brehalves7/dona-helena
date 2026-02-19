import { getProdutos } from '@/app/actions/produtos'
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { formatCurrency } from '@/lib/utils'
import Link from 'next/link'
import Image from 'next/image'

export default async function CataloguePage({ searchParams }: { searchParams: Promise<{ categoria?: string }> }) {
    const { categoria } = await searchParams
    const products = await getProdutos(categoria)

    return (
        <div className="bg-secondary/20 min-h-screen pb-24">
            {/* Header */}
            <div className="bg-white p-6 shadow-sm sticky top-0 z-10 overflow-x-auto">
                <div className="flex gap-4 min-w-max">
                    <Link href="/catalogo" className={`px-4 py-2 rounded-full text-sm font-medium transition ${!categoria ? 'bg-primary text-white' : 'bg-secondary text-secondary-foreground'}`}>
                        Todos
                    </Link>
                    <Link href="/catalogo?categoria=Cama" className={`px-4 py-2 rounded-full text-sm font-medium transition ${categoria === 'Cama' ? 'bg-primary text-white' : 'bg-secondary text-secondary-foreground'}`}>
                        Cama
                    </Link>
                    <Link href="/catalogo?categoria=Mesa" className={`px-4 py-2 rounded-full text-sm font-medium transition ${categoria === 'Mesa' ? 'bg-primary text-white' : 'bg-secondary text-secondary-foreground'}`}>
                        Mesa
                    </Link>
                    <Link href="/catalogo?categoria=Banho" className={`px-4 py-2 rounded-full text-sm font-medium transition ${categoria === 'Banho' ? 'bg-primary text-white' : 'bg-secondary text-secondary-foreground'}`}>
                        Banho
                    </Link>
                </div>
            </div>

            {/* Grid */}
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                    <Link href={`/produto/${product.id}`} key={product.id}>
                        <Card className="h-full hover:shadow-lg transition-shadow overflow-hidden group">
                            <div className="relative h-64 w-full bg-white">
                                {product.imagem_url ? (
                                    <Image
                                        src={product.imagem_url}
                                        alt={product.nome}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                                        Sem Imagem
                                    </div>
                                )}
                                <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-semibold shadow-sm">
                                    {product.material}
                                </div>
                            </div>
                            <CardHeader className="p-4">
                                <CardTitle className="text-lg">{product.nome}</CardTitle>
                                <p className="text-sm text-gray-500">{product.categoria}</p>
                            </CardHeader>
                            <CardFooter className="p-4 pt-0 flex justify-between items-center">
                                <span className="text-xl font-bold text-primary">{formatCurrency(product.valor)}</span>
                                <Button size="sm">Personalizar</Button>
                            </CardFooter>
                        </Card>
                    </Link>
                ))}
            </div>

            {products.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    <p>Nenhum produto encontrado nesta categoria.</p>
                </div>
            )}
        </div>
    )
}
