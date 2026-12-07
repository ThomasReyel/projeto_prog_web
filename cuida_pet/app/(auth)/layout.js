import Navbar from "../components/NavbarAuth";
import Footer from "../components/Footer";

export default function AuthLayout({ children }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}