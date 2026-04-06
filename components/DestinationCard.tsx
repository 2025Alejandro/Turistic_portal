"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Destination } from "@/lib/types/destination";

export default function DestinationCard({
  destination,
  index = 0,
  onPreview,
}: {
  destination: Destination;
  index?: number;
  onPreview?: (slug: string) => void;
}) {
  const costIcons = "💰".repeat(destination.costLevel);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative h-full"
    >
      <Link href={`/destino/${destination.slug}`} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-mexico-primary focus-visible:ring-offset-2 rounded-xl">
        <article className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden h-full flex flex-col cursor-pointer hover:shadow-xl transition-shadow duration-300">
          <div className="h-36 bg-mexico-bg flex items-center justify-center text-6xl relative">
            {destination.icon}
            <span className="absolute top-2 right-2 bg-white px-2 py-1 rounded-full text-xs font-bold shadow text-mexico-secondary">
              ⭐ {destination.rating}
            </span>
          </div>
          <div className="p-5 flex-1 flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold text-mexico-primary bg-orange-50 px-2 py-1 rounded uppercase tracking-wider">
                {destination.category}
              </span>
              <span className="text-xs text-gray-400" title="Costo">
                {costIcons}
              </span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-1 leading-tight">
              {destination.name}
            </h3>
            <p className="text-sm text-gray-500 mb-3">📍 {destination.location}</p>
            <p className="text-sm text-gray-600 line-clamp-2 mb-4 flex-1">
              {destination.description}
            </p>
            <div className="mt-auto pt-3 border-t border-gray-50 flex justify-between items-center text-sm text-mexico-secondary font-medium">
              <span>Ver detalles</span>
              <span aria-hidden>→</span>
            </div>
          </div>
        </article>
      </Link>
      {onPreview && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onPreview(destination.slug);
          }}
          className="absolute bottom-3 right-3 z-10 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-mexico-primary shadow-md border border-mexico-primary/20 hover:bg-mexico-bg focus:outline-none focus-visible:ring-2 focus-visible:ring-mexico-primary"
        >
          Vista rápida
        </button>
      )}
    </motion.div>
  );
}
