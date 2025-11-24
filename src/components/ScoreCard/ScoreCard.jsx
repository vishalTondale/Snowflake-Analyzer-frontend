import React from "react";

export default function ScoreCard({ title, value }) {

  return (
    <div
      style={{
        width: 180,
        padding: 20,
        borderRadius: 16,
        background: "rgba(255, 255, 255, 0.06)",
        backdropFilter: "blur(12px)",
        border: "1px solid rgba(255, 255, 255, 0.15)",
        textAlign: "center",
        color: "#e8f1ff",
        boxShadow: "0 0 15px rgba(0, 238, 255, 0.15)",
        transition: "0.3s",
      }}
    >

      {/* Title */}
      <div
        style={{
          fontSize: 14,
          color: "#9bc4ff",
          letterSpacing: "0.5px",
        }}
      >
        {title}
      </div>

      {/* SCORE VALUE – FIXED VISIBILITY */}
      <div
        style={{
          fontSize: 40,
          fontWeight: 700,
          marginTop: 6,
          color: "#ffffff",
          textShadow: "0 0 10px #00eaff, 0 0 20px #00eaff",
        }}
      >
        {value}
      </div>
    </div>
  );
}
