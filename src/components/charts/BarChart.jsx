import React from "react";
import { Bar } from "react-chartjs-2";

export default function BarChart({ labels = [], values = [], colors = [], title = "" }) {
  const data = {
    labels,
    datasets: [{
      label: title || "Value",
      data: values,
      backgroundColor: colors.length ? colors : "rgba(94,203,255,0.7)",
      borderRadius: 6,
    }]
  };
  const options = {
    responsive: true,
    plugins: { legend: { display: false }, title: { display: !!title, text: title } },
    scales: { x: { grid:{ display:false }, ticks:{ color:"#cbd5e1" } }, y: { ticks:{ color:"#cbd5e1" }, grid:{ color:"rgba(255,255,255,0.04)" } } }
  };
  return <Bar data={data} options={options} />;
}
