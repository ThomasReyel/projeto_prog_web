import { Suspense } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function DashboardLayout({ children }) {
  return (
    <>
      <Suspense fallback={<header className="navbar">Carregando...</header>}>
        <Navbar />
      </Suspense>

      <Suspense fallback={<p>Carregando página...</p>}>
        {children}
      </Suspense>

      <Footer />
    </>
  );
}