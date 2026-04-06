import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { Montserrat, Lato } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Footer";

const Navbar = dynamic(() => import("@/components/Navbar"), {
  ssr: true,
  loading: () => (
    <div
      className="h-16 bg-mexico-secondary border-b border-white/10"
      aria-label="Cargando navegación"
    />
  ),
});

const montserrat = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
});

const lato = Lato({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "700"],
});

export const metadata: Metadata = {
  title: "México Explorer | Los 20 Mejores Destinos",
  description: "Guía interactiva de los mejores destinos de México. Explora playas, ciudades, arqueología y naturaleza. Filtra, compara y planifica tu viaje.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${montserrat.variable} ${lato.variable}`} suppressHydrationWarning>
      <body className="min-h-screen flex flex-col antialiased selection:bg-mexico-accent selection:text-white font-[family-name:var(--font-sans)]" suppressHydrationWarning>
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
