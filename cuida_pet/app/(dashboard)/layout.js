import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { connection } from "next/server";

export default async function DashboardLayout({ children }) {
  await connection();

  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}