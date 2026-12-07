"use cache"
import Link from "next/link";

export default async function Footer() {
  return (
    <footer className="footer">
      <Link href="/dashboard" className="footer-logo">
        🐾 CuidaPet
      </Link>

      <p>
        Cuidando de quem faz parte da sua família.
      </p>

      <span>
        © 2026 CuidaPet. Todos os direitos reservados.
      </span>
    </footer>
  );
}