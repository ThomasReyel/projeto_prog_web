import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logoutAction } from "@/app/actions/auth";

export default async function Navbar() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const nome =
    user?.user_metadata?.nome ||
    user?.email?.split("@")[0] ||
    "Usuário";

  return (
    <header className="navbar">
      <Link href={user ? "/dashboard" : "/login"} className="navbar-logo">
        <span>🐾</span> CuidaPet
      </Link>

      <nav className="navbar-actions">
        {user ? (
          <>
            <span className="navbar-greeting">
              Olá, <strong>{nome}</strong>!
            </span>

            <Link href="/animais/novo" className="navbar-button">
              + Cadastrar animal
            </Link>

            <form action={logoutAction}>
              <button type="submit" className="navbar-logout">
                Sair da conta
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className="navbar-link">
              Entrar
            </Link>

            <Link href="/cadastro" className="navbar-button">
              Criar conta
            </Link>
          </>
        )}
      </nav>
    </header>
  );
}