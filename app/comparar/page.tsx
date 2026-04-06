import { Suspense } from "react";
import CompararClient from "./CompararClient";

export default function CompararPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-center text-gray-500">Cargando comparador…</div>
      }
    >
      <CompararClient />
    </Suspense>
  );
}
