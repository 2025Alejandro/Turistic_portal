"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Map, BarChart3, Compass, Home, Search, Calculator, FileText } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Inicio", icon: Home },
  { href: "/explorar", label: "Explorar", icon: Compass },
  { href: "/mapa", label: "Mapa", icon: Map },
  { href: "/informe", label: "Informe", icon: FileText },
  { href: "/estadisticas", label: "Estadísticas", icon: BarChart3 },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-mexico-secondary text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <span className="text-2xl">🇲🇽</span>
            <span className="font-bold text-xl tracking-wider">MÉXICO EXPLORER</span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-colors ${
                  pathname === href ? "bg-white/20 text-mexico-accent" : "hover:bg-white/10 hover:text-mexico-accent"
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            ))}
            {/* Dropdown Categorías */}
            <div className="relative group">
              <button className="flex items-center gap-1.5 px-4 py-2 rounded-lg hover:bg-white/10 hover:text-mexico-accent transition-colors">
                <Compass className="w-4 h-4" />
                Categorías
              </button>
              <div className="absolute top-full left-0 pt-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <div className="bg-white text-gray-800 rounded-lg shadow-xl py-2 min-w-[200px]">
                  <Link href="/categorias/playas" className="block px-4 py-2 hover:bg-mexico-bg">🏖️ Playas</Link>
                  <Link href="/categorias/ciudades" className="block px-4 py-2 hover:bg-mexico-bg">🏙️ Ciudades</Link>
                  <Link href="/categorias/arqueologia" className="block px-4 py-2 hover:bg-mexico-bg">🏛️ Arqueología</Link>
                  <Link href="/categorias/naturaleza" className="block px-4 py-2 hover:bg-mexico-bg">🌿 Naturaleza</Link>
                  <Link href="/categorias/pueblos-magicos" className="block px-4 py-2 hover:bg-mexico-bg">✨ Pueblos Mágicos</Link>
                </div>
              </div>
            </div>
            <Link
              href="/buscar"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-colors ${
                pathname === "/buscar" ? "bg-white/20 text-mexico-accent" : "hover:bg-white/10 hover:text-mexico-accent"
              }`}
            >
              <Search className="w-4 h-4" />
              Buscar
            </Link>
            <Link
              href="/planificador"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-colors ${
                pathname === "/planificador" ? "bg-white/20 text-mexico-accent" : "hover:bg-white/10 hover:text-mexico-accent"
              }`}
            >
              <Calculator className="w-4 h-4" />
              Planificador
            </Link>
            <Link
              href="/comparar"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-colors ${
                pathname === "/comparar" ? "bg-white/20 text-mexico-accent" : "hover:bg-white/10 hover:text-mexico-accent"
              }`}
            >
              Comparar
            </Link>
            <Link
              href="/acerca"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-colors ${
                pathname === "/acerca" ? "bg-white/20 text-mexico-accent" : "hover:bg-white/10 hover:text-mexico-accent"
              }`}
            >
              Acerca
            </Link>
            <Link
              href="/recorridos"
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg transition-colors ${
                pathname === "/recorridos" ? "bg-white/20 text-mexico-accent" : "hover:bg-white/10 hover:text-mexico-accent"
              }`}
            >
              Recorridos
            </Link>
          </div>

          <button
            type="button"
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menú"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-mexico-secondary border-t border-white/10"
          >
            <div className="px-4 py-4 flex flex-col gap-2">
              {navLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-2 px-3 rounded-lg ${pathname === href ? "bg-white/20" : "hover:bg-white/10"}`}
                >
                  {label}
                </Link>
              ))}
              <div className="border-t border-white/10 pt-2 mt-2">
                <p className="px-3 py-1 text-sm text-white/70">Categorías</p>
                <Link href="/categorias/playas" onClick={() => setMobileOpen(false)} className="block py-2 px-3 hover:bg-white/10 rounded-lg">🏖️ Playas</Link>
                <Link href="/categorias/ciudades" onClick={() => setMobileOpen(false)} className="block py-2 px-3 hover:bg-white/10 rounded-lg">🏙️ Ciudades</Link>
                <Link href="/categorias/arqueologia" onClick={() => setMobileOpen(false)} className="block py-2 px-3 hover:bg-white/10 rounded-lg">🏛️ Arqueología</Link>
                <Link href="/categorias/naturaleza" onClick={() => setMobileOpen(false)} className="block py-2 px-3 hover:bg-white/10 rounded-lg">🌿 Naturaleza</Link>
                <Link href="/categorias/pueblos-magicos" onClick={() => setMobileOpen(false)} className="block py-2 px-3 hover:bg-white/10 rounded-lg">✨ Pueblos Mágicos</Link>
              </div>
              <Link href="/buscar" onClick={() => setMobileOpen(false)} className="py-2 px-3 hover:bg-white/10 rounded-lg">Buscar</Link>
              <Link href="/planificador" onClick={() => setMobileOpen(false)} className="py-2 px-3 hover:bg-white/10 rounded-lg">Planificador</Link>
              <Link href="/comparar" onClick={() => setMobileOpen(false)} className="py-2 px-3 hover:bg-white/10 rounded-lg">Comparar</Link>
              <Link href="/acerca" onClick={() => setMobileOpen(false)} className="py-2 px-3 hover:bg-white/10 rounded-lg">Acerca</Link>
              <Link href="/recorridos" onClick={() => setMobileOpen(false)} className="py-2 px-3 hover:bg-white/10 rounded-lg">Recorridos</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
