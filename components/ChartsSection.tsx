"use client";

import { useMemo } from "react";
import type { TooltipItem } from "chart.js";
import "@/lib/chartRegister";
import { Bar, Bubble, Doughnut, Radar } from "react-chartjs-2";
import { destinations } from "@/lib/destinations";
import {
  countByCategory,
  topByPopularity,
  radarProfileAverages,
} from "@/lib/analytics";

const categoryColors: Record<string, string> = {
  Playa: "#e6af2e",
  Ciudad: "#1a4e5d",
  Arqueología: "#c24d2c",
  Naturaleza: "#48bb78",
  "Pueblo Mágico": "#9f7aea",
};

const chartColors = {
  primary: "#c24d2c",
  secondary: "#1a4e5d",
  accent: "#e6af2e",
  muted: "#94a3b8",
};

export default function ChartsSection() {
  const popularityData = useMemo(() => {
    const sorted = topByPopularity(destinations, 10);
    return {
      labels: sorted.map((d) => d.name),
      datasets: [
        {
          label: "Índice de popularidad (0-100)",
          data: sorted.map((d) => d.popularity),
          backgroundColor: chartColors.primary,
          borderRadius: 6,
          hoverBackgroundColor: chartColors.secondary,
        },
      ],
    };
  }, []);

  const scatterData = useMemo(() => {
    const points = destinations.map((d) => ({
      x: d.days,
      y: d.costLevel,
      r: d.rating * 3,
      label: d.name,
      category: d.category,
    }));
    return {
      datasets: [
        {
          label: "Destinos",
          data: points,
          backgroundColor: points.map((p) => categoryColors[p.category] || "#999"),
          borderColor: "#fff",
          borderWidth: 1,
        },
      ],
    };
  }, []);

  const doughnutData = useMemo(() => {
    const counts = countByCategory(destinations);
    const labels = Object.keys(counts);
    return {
      labels: labels.map((l) => `${l} (${counts[l]})`),
      datasets: [
        {
          data: labels.map((l) => counts[l]),
          backgroundColor: labels.map((l) => categoryColors[l] || chartColors.muted),
          borderWidth: 2,
          borderColor: "#fff",
          hoverOffset: 8,
        },
      ],
    };
  }, []);

  const radarData = useMemo(() => {
    const avg = radarProfileAverages(destinations);
    return {
      labels: ["Popularidad media", "Rating ×20", "Índice interés"],
      datasets: [
        {
          label: "Promedio del catálogo",
          data: [avg.popularity, avg.rating * 20, avg.interest],
          backgroundColor: "rgba(194, 77, 44, 0.2)",
          borderColor: chartColors.primary,
          borderWidth: 2,
          pointBackgroundColor: chartColors.secondary,
        },
      ],
    };
  }, []);

  const optionsBar = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index" as const, intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx: TooltipItem<"bar">) =>
            `Popularidad: ${ctx.parsed.y ?? ""}`,
        },
      },
    },
    scales: {
      y: { beginAtZero: true, max: 100 },
      x: { ticks: { maxRotation: 45, minRotation: 45 } },
    },
  };

  const optionsBubble = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "point" as const, intersect: true },
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (item: TooltipItem<"bubble">) => {
            const p = item.raw as { label: string; x: number; y: number };
            return `${p.label}: ${p.x} días, costo nivel ${p.y}`;
          },
        },
      },
    },
    scales: {
      x: {
        title: { display: true, text: "Días recomendados" },
        min: 0,
        max: 6,
      },
      y: {
        title: { display: true, text: "Nivel de costo (1=Bajo, 3=Alto)" },
        min: 0,
        max: 4,
        ticks: { stepSize: 1 },
      },
    },
  };

  const optionsDoughnut = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" as const, labels: { boxWidth: 12, padding: 16 } },
      tooltip: {
        callbacks: {
          label: (ctx: TooltipItem<"doughnut">) => {
            const v = ctx.parsed;
            const n = typeof v === "number" ? v : 0;
            return `${ctx.label ?? ""}: ${n} destinos`;
          },
        },
      },
    },
  };

  const optionsRadar = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true, position: "bottom" as const },
      tooltip: {
        callbacks: {
          label: (ctx: TooltipItem<"radar">) => {
            const v = ctx.parsed.r;
            return `${ctx.dataset.label ?? ""}: ${v ?? ""}`;
          },
        },
      },
    },
    scales: {
      r: {
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 20 },
      },
    },
  };

  return (
    <div className="space-y-10">
      <p className="text-sm text-gray-600 max-w-3xl">
        Datos derivados del catálogo editorial (JSON). Los gráficos son interactivos: pasa el cursor para ver
        detalles. Colores alineados con la paleta México (terracota, talavera, dorado).
      </p>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-2 text-center font-[family-name:var(--font-display)]">
            Top 10 destinos más populares
          </h2>
          <p className="text-sm text-gray-500 text-center mb-6">
            Índice editorial 0–100. Hover sobre cada barra.
          </p>
          <div className="h-[320px]">
            <Bar data={popularityData} options={optionsBar} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-2 text-center font-[family-name:var(--font-display)]">
            Presupuesto vs. tiempo
          </h2>
          <p className="text-sm text-gray-500 text-center mb-6">
            Eje X: días sugeridos. Eje Y: nivel de costo. Tamaño = rating.
          </p>
          <div className="h-[320px]">
            <Bubble data={scatterData} options={optionsBubble} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-2 text-center font-[family-name:var(--font-display)]">
            Distribución por categoría
          </h2>
          <p className="text-sm text-gray-500 text-center mb-6">
            Cuántos destinos hay por tipo de experiencia.
          </p>
          <div className="h-[300px] flex items-center justify-center">
            <Doughnut data={doughnutData} options={optionsDoughnut} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-2 text-center font-[family-name:var(--font-display)]">
            Perfil promedio del catálogo
          </h2>
          <p className="text-sm text-gray-500 text-center mb-6">
            Popularidad, rating (×20 para escala) e índice de interés turístico medio.
          </p>
          <div className="h-[300px]">
            <Radar data={radarData} options={optionsRadar} />
          </div>
        </div>
      </div>
    </div>
  );
}
