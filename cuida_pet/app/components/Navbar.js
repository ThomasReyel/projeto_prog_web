
import Link from "next/link"

export default function Navbar() {
    return (
        <header className="navbar">

            <div className="navbar-content">

                <Link href="/login" className="navbar-brand">
                    <span className="navbar-icon">🐾</span>
                    <span>PetCare</span>
                </Link>

                <nav className="navbar-links">
                    <Link href="/login">
                        Entrar
                    </Link>

                    <Link
                        href="/cadastro"
                        className="navbar-register"
                    >
                        Criar conta
                    </Link>
                </nav>

            </div>

        </header>
    )
}
