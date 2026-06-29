import React, { memo, useMemo, useRef } from "react";
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import { FiDownload } from "react-icons/fi";

ChartJS.register(
  BarElement,
  CategoryScale,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip
);

function TrendChart({
  title,
  description,
  labels,
  values,
  type = "line",
  datasetLabel,
  color = "#2563eb",
}) {
  const chartRef = useRef(null);

  const data = useMemo(
    () => ({
      labels,
      datasets: [
        {
          label: datasetLabel,
          data: values,
          borderColor: color,
          backgroundColor: type === "line" ? `${color}22` : `${color}cc`,
          fill: type === "line",
          borderWidth: 3,
          tension: 0.42,
          pointRadius: 4,
          pointHoverRadius: 6,
          borderRadius: type === "bar" ? 12 : 0,
        },
      ],
    }),
    [color, datasetLabel, labels, type, values]
  );

  const options = useMemo(
    () => ({
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          labels: {
            usePointStyle: true,
            boxWidth: 8,
          },
        },
        tooltip: {
          enabled: true,
          backgroundColor: "rgba(15, 23, 42, 0.92)",
          padding: 12,
          titleFont: {
            weight: "700",
          },
          bodyFont: {
            weight: "600",
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
          ticks: {
            font: {
              weight: "700",
            },
          },
        },
        y: {
          beginAtZero: true,
          grid: {
            color: "rgba(148, 163, 184, 0.2)",
          },
          ticks: {
            font: {
              weight: "700",
            },
          },
        },
      },
    }),
    []
  );

  function handleDownload() {
    const chart = chartRef.current;

    if (!chart) {
      return;
    }

    const link = document.createElement("a");
    link.download = `${title.toLowerCase().replaceAll(" ", "-")}.png`;
    link.href = chart.toBase64Image();
    link.click();
  }

  const ChartComponent = type === "bar" ? Bar : Line;

  return (
    <article className="chartCard">
      <div className="chartHeader">
        <div>
          <span className="eyebrow">Analytics</span>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>

        <button className="secondaryButton" type="button" onClick={handleDownload}>
          <FiDownload />
          PNG
        </button>
      </div>

      <div className="chartCanvas">
        <ChartComponent ref={chartRef} data={data} options={options} />
      </div>
    </article>
  );
}

export default memo(TrendChart);