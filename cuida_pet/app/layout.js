
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import "./globals.css"

export const metadata = {
    title: "PetCare | Controle de Vacinação",
    description: "Organize e acompanhe a vacinação dos seus pets."
}

export default function RootLayout({ children }) {
    return (
        <html lang="pt-BR">
            <body>
                <Navbar />

                {children}

                <Footer />
            </body>
        </html>
    )
}
