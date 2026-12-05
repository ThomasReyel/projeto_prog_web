
"use server"

import { createClient } from "@/lib/supabase/server"
import { redirect } from "next/navigation"

export async function loginAction(prevState, formData) {
    const email = formData.get("email")
    const senha = formData.get("senha")

    if (!email || !senha) {
        return {
            error: "Preencha todos os campos."
        }
    }

    const supabase = await createClient()

    const { error } = await supabase.auth.signInWithPassword({
        email,
        password: senha
    })

    if (error) {
        return {
            error: "Email ou senha inválidos."
        }
    }

    redirect("/dashboard")
}

export async function cadastroAction(prevState, formData) {
    const nome = formData.get("nome")
    const email = formData.get("email")
    const senha = formData.get("senha")

    if (!nome || !email || !senha) {
        return {
            error: "Preencha todos os campos."
        }
    }

    if (senha.length < 6) {
        return {
            error: "A senha deve possuir pelo menos 6 caracteres."
        }
    }

    const supabase = await createClient()

    const { data, error } = await supabase.auth.signUp({
        email,
        password: senha,
        options: {
            data: {
                nome: nome
            }
        }
    })

    if (error) {
        return {
            error: error.message
        }
    }

    if (data.session) {
        redirect("/dashboard")
    }

    return {
        success: "Cadastro realizado! Verifique seu email para confirmar a conta."
    }
}
export async function logoutAction() {
    const supabase = await createClient();

    await supabase.auth.signOut();

    redirect("/login");
}