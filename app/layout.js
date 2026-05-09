import "./globals.css";

export const metadata = {
  title: "Kyros Docs",
  description: "Documentación oficial",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}