"use cache"
export default async function Footer() {
    return (
        <footer className="footer">

            <div className="footer-content">

                <div className="footer-brand">
                    <span>🐾</span>
                    <strong>CuidaPet</strong>
                </div>

                <p>
                    Organizando os cuidados e a vacinação
                    dos seus melhores amigos.
                </p>

                <span className="footer-copyright">
                    © {new Date().getFullYear()} CuidaPet.
                    Todos os direitos reservados.
                </span>

            </div>

        </footer>
    )
}
