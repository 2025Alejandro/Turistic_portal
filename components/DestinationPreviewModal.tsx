"use client";

import { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { destinations } from "@/lib/destinations";
import DestinationDetailSections from "@/components/DestinationDetailSections";

export default function DestinationPreviewModal({
  slug,
  onClose,
}: {
  slug: string | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dest = useMemo(() => (slug ? destinations.find((d) => d.slug === slug) : undefined), [slug]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    if (slug && dest) {
      if (!el.open) el.showModal();
    } else {
      el.close();
    }
  }, [slug, dest]);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;
    const onCancel = (e: Event) => {
      e.preventDefault();
      onClose();
    };
    el.addEventListener("cancel", onCancel);
    return () => el.removeEventListener("cancel", onCancel);
  }, [onClose]);

  return (
    <dialog
      ref={dialogRef}
      className="fixed left-1/2 top-1/2 z-[100] w-[min(100vw-1rem,48rem)] max-h-[min(90vh,720px)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-gray-200 bg-white p-0 shadow-2xl backdrop:bg-black/50 open:flex open:flex-col"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-labelledby={dest ? "preview-dest-title" : undefined}
    >
      {dest ? (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-gray-100 bg-mexico-secondary px-4 py-3 text-white shrink-0">
            <div>
              <p className="text-xs uppercase tracking-wide text-white/80">Vista rápida</p>
              <h2 id="preview-dest-title" className="text-xl font-bold font-[family-name:var(--font-display)]">
                {dest.icon} {dest.name}
              </h2>
              <p className="text-sm text-white/90">📍 {dest.location}</p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-mexico-accent"
              aria-label="Cerrar vista rápida"
            >
              <span className="text-2xl leading-none" aria-hidden>
                ×
              </span>
            </button>
          </div>
          <div className="overflow-y-auto flex-1 px-4 py-6 md:px-6">
            <DestinationDetailSections dest={dest} />
          </div>
          <div className="flex flex-wrap gap-2 border-t border-gray-100 p-4 bg-gray-50 shrink-0">
            <Link
              href={`/destino/${dest.slug}`}
              className="inline-flex flex-1 min-w-[10rem] justify-center items-center px-4 py-2.5 rounded-xl bg-mexico-primary text-white text-sm font-medium hover:opacity-90 transition-opacity"
              onClick={onClose}
            >
              Abrir ficha completa
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              Cerrar
            </button>
          </div>
        </>
      ) : null}
    </dialog>
  );
}
