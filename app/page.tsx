import Link from "next/link";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-secondary">
            <h1 className="text-4xl font-bold text-primary mb-4">Dona Helena</h1>
            <p className="text-lg text-secondary-foreground mb-8">Bordados de Cama e Mesa</p>
            <div className="flex gap-4">
                <Link href="/catalogo" className="bg-primary text-white px-6 py-3 rounded-lg shadow-md hover:bg-opacity-90 transition">
                    Ver Catálogo
                </Link>
                <Link href="/login" className="border border-primary text-primary px-6 py-3 rounded-lg hover:bg-primary hover:text-white transition">
                    Entrar
                </Link>
            </div>
        </main>
    );
}
