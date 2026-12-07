
import Link from "next/link"
import LoginForm from "../../components/LoginForm"

export default function LoginPage() {
    return (
        <main className="auth-container">
            

            <section className="auth-card">

                <div className="auth-brand">
                    <span className="brand-icon">🐾</span>

                    <h1>CuidaPet</h1>

                    <p>
                        Cuidando de quem faz parte da sua família.
                    </p>
                </div>

                <div className="auth-heading">
                    <h2>Bem-vindo de volta!</h2>

                    <p>
                        Entre para acompanhar a saúde do seu pet.
                    </p>
                </div>

                <LoginForm />

                <div className="auth-back">
                    <Link href="/">
                        Voltar para o início
                    </Link>
                </div>

            </section>

        </main>
    )
}
