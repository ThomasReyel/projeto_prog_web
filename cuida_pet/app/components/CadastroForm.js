
"use client"

import Link from "next/link"
import { useActionState } from "react"
import { cadastroAction } from "@/app/actions/auth"

const initialState = {
    error: "",
    success: ""
}

export default function CadastroForm() {
    const [state, formAction, isPending] = useActionState(
        cadastroAction,
        initialState
    )

    return (
        <form action={formAction} className="auth-form">

            <div className="form-group">
                <label htmlFor="nome">Nome completo</label>

                <input
                    type="text"
                    id="nome"
                    name="nome"
                    placeholder="Digite seu nome"
                    autoComplete="name"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">Email</label>

                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="seuemail@exemplo.com"
                    autoComplete="email"
                    required
                />
            </div>

            <div className="form-group">
                <label htmlFor="senha">Senha</label>

                <input
                    type="password"
                    id="senha"
                    name="senha"
                    placeholder="Crie uma senha"
                    autoComplete="new-password"
                    minLength={6}
                    required
                />
            </div>

            {state?.error && (
                <p className="form-error" role="alert">
                    {state.error}
                </p>
            )}

            {state?.success && (
                <p className="form-success" role="status">
                    {state.success}
                </p>
            )}

            <button
                type="submit"
                className="btn-primary"
                disabled={isPending}
            >
                {isPending ? "Criando conta..." : "Criar conta"}
            </button>

            <div className="form-footer">
                <span>Já possui uma conta?</span>

                <Link href="/login">
                    Faça login
                </Link>
            </div>

        </form>
    )
}
