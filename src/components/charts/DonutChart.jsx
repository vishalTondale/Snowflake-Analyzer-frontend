import React from "react";
import { Pie } from "react-chartjs-2";

export default function DonutChart({ labels=[], values=[], colors=[], title="" }) {
  const data = {
    labels,
    datasets: [{
      data: values,
      backgroundColor: colors.length ? colors : ["#7b00ff","#00eaff","#ff9f43"],
      cutout: "60%"
    }]
  };
  const options = {
    responsive: true,
    plugins: { legend: { position: "bottom", labels:{ color:"#cbd5e1" } }, title:{ display: !!title, text: title } }
  };
  return <Pie data={data} options={options} />;
}
