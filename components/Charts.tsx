"use client";

import { useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  BarController,
  LineController,
  RadarController,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler,
  type ChartConfiguration,
} from "chart.js";

ChartJS.register(
  BarController,
  LineController,
  RadarController,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

function useChart(config: ChartConfiguration) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const chart = new ChartJS(ref.current, config);
    return () => chart.destroy();
  }, []);

  return ref;
}

export function InfoVolumeChart() {
  const ref = useChart({
    type: "bar",
    data: {
      labels: ["과거 정보량", "현대 정보량"],
      datasets: [
        {
          data: [1, 5],
          backgroundColor: ["#475569", "#06b6d4"],
          borderRadius: 6,
        },
      ],
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, grid: { color: "#1e293b" } },
        x: { grid: { display: false } },
      },
    },
  });

  return (
    <div className="chart-container">
      <canvas ref={ref} />
    </div>
  );
}

export function CognitiveModeChart() {
  const ref = useChart({
    type: "radar",
    data: {
      labels: ["반응성", "감정성", "논리성", "검증성", "동조성"],
      datasets: [
        {
          label: "현재",
          data: [9, 8, 2, 3, 9],
          borderColor: "#f97316",
          backgroundColor: "rgba(249, 115, 22, 0.2)",
        },
      ],
    },
    options: {
      maintainAspectRatio: false,
      scales: {
        r: {
          grid: { color: "#334155" },
          ticks: { display: false },
          pointLabels: { color: "#cbd5e1" },
        },
      },
      plugins: { legend: { display: false } },
    },
  });

  return (
    <div className="chart-container">
      <canvas ref={ref} />
    </div>
  );
}

export function AIImpactChart() {
  const ref = useChart({
    type: "line",
    data: {
      labels: ["소셜시대", "과부하시대", "AI초기", "AI가속"],
      datasets: [
        {
          data: [30, 70, 100, 180],
          borderColor: "#ec4899",
          tension: 0.4,
          fill: true,
          backgroundColor: "rgba(236, 72, 153, 0.1)",
        },
      ],
    },
    options: {
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { display: false },
        x: { grid: { display: false }, ticks: { color: "#cbd5e1" } },
      },
    },
  });

  return (
    <div className="chart-container">
      <canvas ref={ref} />
    </div>
  );
}
