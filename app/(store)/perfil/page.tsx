import { logout } from '@/app/actions/auth'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { createClient } from '@/lib/supabase-server'
import Link from 'next/link'

export default async function ProfilePage() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    // Fetch profile data
    let profile = null
    if (user) {
        const { data } = await supabase.from('profiles').select('*').eq('id', user.id).single()
        profile = data
    }

    return (
        <div className="min-h-screen bg-secondary/30 p-4 pb-24 flex items-center justify-center">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="w-20 h-20 bg-primary/20 rounded-full mx-auto flex items-center justify-center text-3xl font-serif text-primary mb-4">
                        {profile?.full_name?.charAt(0) || user?.email?.charAt(0) || 'U'}
                    </div>
                    <CardTitle>{profile?.full_name || 'Usuário'}</CardTitle>
                    <p className="text-sm text-gray-500">{user?.email}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                    {profile?.role === 'admin' && (
                        <Link href="/dashboard/admin">
                            <Button variant="outline" className="w-full">Acessar Admin</Button>
                        </Link>
                    )}

                    <Link href="/meus-pedidos">
                        <Button variant="outline" className="w-full mt-2">Meus Pedidos</Button>
                    </Link>

                    <form action={logout}>
                        <Button variant="ghost" type="submit" className="w-full text-red-500 hover:text-red-700 hover:bg-red-50">
                            Sair
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
