
import CadastroForm from "../../components/CadastroForm"

export default function CadastroPage() {
    return (
        <main className="auth-container">

            <section className="auth-card">

                <div className="auth-brand">
                    <span className="brand-icon">🐾</span>

                    <h1>CuidaPet</h1>

                    <p>
                        Cuide da saúde dos seus companheiros.
                    </p>
                </div>

                <div className="auth-heading">
                    <h2>Crie sua conta</h2>

                    <p>
                        Comece a organizar a vacinação dos seus pets.
                    </p>
                </div>

                <CadastroForm />

            </section>

        </main>
    )
}
