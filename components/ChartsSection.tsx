"use client";

import { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  BubbleController,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";
import { Bar, Bubble } from "react-chartjs-2";
import { destinations } from "@/lib/destinations";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  BubbleController,
  Tooltip,
  Legend,
  Filler
);

const categoryColors: Record<string, string> = {
  Playa: "#e6af2e",
  Ciudad: "#1a4e5d",
  Arqueología: "#c24d2c",
  Naturaleza: "#48bb78",
  "Pueblo Mágico": "#9f7aea",
};

export default function ChartsSection() {
  const popularityData = useMemo(() => {
    const sorted = [...destinations].sort((a, b) => b.popularity - a.popularity).slice(0, 10);
    return {
      labels: sorted.map((d) => d.name),
      datasets: [
        {
          label: "Índice de popularidad (0-100)",
          data: sorted.map((d) => d.popularity),
          backgroundColor: "#c24d2c",
          borderRadius: 4,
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

  const optionsBar = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true, max: 100 },
    },
  };

  const optionsBubble = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context: { raw: { label: string; x: number; y: number } }) => {
            const p = context.raw;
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

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">
          Top 10 destinos más populares
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Basado en volumen de búsquedas y afluencia anual.
        </p>
        <div className="h-[320px]">
          <Bar data={popularityData} options={optionsBar} />
        </div>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-xl font-bold text-gray-800 mb-2 text-center">
          Presupuesto vs. tiempo
        </h2>
        <p className="text-sm text-gray-500 text-center mb-6">
          Días recomendados vs. nivel de costo. Tamaño = rating.
        </p>
        <div className="h-[320px]">
          <Bubble data={scatterData} options={optionsBubble} />
        </div>
      </div>
    </div>
  );
}
