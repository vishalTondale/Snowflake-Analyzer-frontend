// src/components/FloatingIcons.jsx
import React from "react";
import styles from "../styles/FloatingIcons.module.css";
import { Box, ShieldCheck } from "lucide-react";

export default function FloatingIcons({ className }) {
  return (
    <div className={`${styles.wrap} ${className || ""}`}>
      <div className={styles.box}><Box size={56} /></div>
      <div className={styles.shield}><ShieldCheck size={64} /></div>
    </div>
  );
}
