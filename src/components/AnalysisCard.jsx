// src/components/AnalysisCard.jsx
import React from "react";
import styles from "../styles/AnalysisCard.module.css";

function severityColor(score) {
  if (score >= 80) return {bg: "rgba(16,185,129,0.12)", border:"#10b981", text:"#10b981"}; // green
  if (score >= 50) return {bg: "rgba(250,204,21,0.08)", border:"#f59e0b", text:"#f59e0b"}; // amber
  return {bg: "rgba(239,68,68,0.08)", border:"#ef4444", text:"#ef4444"}; // red
}

export default function AnalysisCard({ title, value, subtitle }) {
  const sev = severityColor(Number(value));
  return (
    <div style={{
      padding:16, borderRadius:12, background:sev.bg, border:`1px solid ${sev.border}`,
      minWidth:160, textAlign:"center", color:"#e6f7ff"
    }}>
      <div style={{fontSize:12, color:"#a8cde6"}}>{title}</div>
      <div style={{fontSize:28, fontWeight:700, marginTop:6, color:sev.text}}>{value}</div>
      {subtitle && <div style={{fontSize:12, color:"#b7cfe6", marginTop:6}}>{subtitle}</div>}
    </div>
  );
}
