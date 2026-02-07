"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero({
  title = "Descubre los 20 Tesoros de México",
  subtitle = "Desde playas paradisíacas y ciudades virreinales hasta selvas místicas y ruinas ancestrales. Utiliza nuestra herramienta interactiva para filtrar, comparar y encontrar tu próxima aventura.",
  showCta = true,
  compact = false,
}: {
  title?: string;
  subtitle?: string;
  showCta?: boolean;
  compact?: boolean;
}) {
  return (
    <header className="bg-white border-b-4 border-mexico-accent">
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${compact ? "py-10" : "py-16 sm:py-24"} flex flex-col md:flex-row items-center`}>
        <div className="md:w-1/2 md:pr-12 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="text-base text-mexico-primary font-semibold tracking-wide uppercase"
          >
            Guía Definitiva
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mt-2 text-4xl leading-tight font-extrabold tracking-tight text-gray-900 sm:text-5xl font-[family-name:var(--font-display)]"
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mt-4 max-w-2xl text-lg sm:text-xl text-gray-500 mx-auto md:mx-0"
          >
            {subtitle}
          </motion.p>
          {showCta && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 }}
              className="mt-8"
            >
              <Link
                href="/explorar"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-mexico-primary hover:opacity-90 transition-all shadow-md hover:shadow-lg"
              >
                Explorar Destinos
              </Link>
            </motion.div>
          )}
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="md:w-1/2 mt-10 md:mt-0 flex justify-center"
        >
          <div className="bg-mexico-bg p-8 rounded-full shadow-2xl border-dashed border-4 border-mexico-secondary w-48 h-48 sm:w-64 sm:h-64 flex items-center justify-center text-8xl sm:text-9xl select-none">
            🌵
          </div>
        </motion.div>
      </div>
    </header>
  );
}
