import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { logoutAction } from "@/app/actions/auth";
import { connection } from "next/server";

export default async function Navbar() {
  await connection();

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
      <Link href={"/dashboard"} className="navbar-logo">
        <span>🐾</span> CuidaPet
      </Link>

      <nav className="navbar-actions">
          <>
            <span className="navbar-greeting">
              Olá, <strong>{nome}</strong>!
            </span>
            
            <form action={logoutAction}>
              <button type="submit" className="navbar-logout">
                Sair da conta
              </button>
            </form>
          </>
      </nav>
    </header>
  );
}