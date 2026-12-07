import Link from "next/link";

export default function NavbarAuth() {
  return (
    <header className="navbar">
      <Link href="/login" className="navbar-logo">
        <span>🐾</span> PetCare
      </Link>

      <nav className="navbar-actions">
        <Link href="/login" className="navbar-link">
          Entrar
        </Link>

        <Link href="/cadastro" className="navbar-button">
          Criar conta
        </Link>
      </nav>
    </header>
  );
}