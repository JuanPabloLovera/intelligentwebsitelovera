import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Juan Pablo Lovera Romero | CV web de élite",
  description:
    "CV web premium y responsivo de Juan Pablo Lovera Romero, enfocado en soluciones con IA aplicada, operación crítica, automatización y observabilidad.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
