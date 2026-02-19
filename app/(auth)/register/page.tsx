'use client'

import { handleRegister } from '@/app/actions/auth'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import Link from 'next/link'
import { useActionState } from 'react'

const initialState = {
    error: '',
}

export default function RegisterPage() {
    const [state, formAction, isPending] = useActionState(async (prevState: any, formData: FormData) => {
        const result = await handleRegister(formData);
        return result || { error: '' };
    }, initialState)

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-secondary p-4">
            <div className="w-full max-w-md space-y-8 rounded-xl bg-white p-8 shadow-lg">
                <div className="text-center">
                    <h1 className="text-3xl font-serif font-bold text-primary">Dona Helena</h1>
                    <p className="mt-2 text-sm text-gray-600">Crie sua conta exclusiva</p>
                </div>

                <form action={formAction} className="mt-8 space-y-6">
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="fullName" className="sr-only">Nome Completo</label>
                            <Input
                                id="fullName"
                                name="fullName"
                                type="text"
                                autoComplete="name"
                                required
                                placeholder="Nome Completo"
                                className="h-12"
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="sr-only">Email</label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                placeholder="Email"
                                className="h-12"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="sr-only">Senha</label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="new-password"
                                required
                                placeholder="Senha"
                                className="h-12"
                            />
                        </div>
                    </div>

                    {state?.error && (
                        <div className="text-red-500 text-sm text-center font-medium">
                            {state.error}
                        </div>
                    )}

                    <Button type="submit" disabled={isPending} className="w-full h-12 text-lg">
                        {isPending ? 'Cadastrando...' : 'Cadastrar'}
                    </Button>

                    <div className="text-center text-sm">
                        <span className="text-gray-500">Já tem conta? </span>
                        <Link href="/login" className="font-semibold text-primary hover:text-primary/80">
                            Entrar
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    )
}
