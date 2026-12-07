import "./globals.css";

export const metadata = {
  title: "PetCare",
  description: "Gerenciamento de animais e vacinação.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}