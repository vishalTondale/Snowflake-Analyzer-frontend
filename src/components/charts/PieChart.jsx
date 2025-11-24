import React from "react";
import { Pie } from "react-chartjs-2";

export default function PieChart({ labels = [], values = [], colors = [], title = "" }) {
  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: colors.length ? colors : ["#00eaff","#7b00ff","#ff66aa"]
    }]
  };
  const options = {
    responsive: true,
    plugins: { legend: { position: "bottom", labels:{ color:"#cbd5e1" } }, title:{ display: !!title, text: title } }
  };
  return <Pie data={data} options={options} />;
}
