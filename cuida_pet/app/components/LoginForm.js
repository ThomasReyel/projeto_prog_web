
"use client"

import Link from "next/link"
import { useActionState } from "react"
import { loginAction } from "@/app/actions/auth"

const initialState = {
    error: ""
}

export default function LoginForm() {
    //Recebe um server action e um estado e faz o controle de carregamento e todo o trâmite do processamento
    //do server actions. Ele faz 3 trabalhos em 1 só hook
    const [state, formAction, isPending] = useActionState(
        loginAction,
        initialState
    )

    return (
        <form action={formAction} className="auth-form">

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
                    placeholder="Digite sua senha"
                    autoComplete="current-password"
                    required
                />
            </div>

            {state?.error && (
                <p className="form-error" role="alert">
                    {state.error}
                </p>
            )}

            <button
                type="submit"
                className="btn-primary"
                disabled={isPending}
            >
                {isPending ? "Entrando..." : "Entrar"}
            </button>

            <div className="form-footer">
                <span>Ainda não possui uma conta?</span>

                <Link href="/cadastro">
                    Cadastre-se
                </Link>
            </div>

        </form>
    )
}
