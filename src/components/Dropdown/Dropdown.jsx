import React from "react";
import styles from "./Dropdown.module.css";

export default function Dropdown({ label, value, options = [], onChange }) {
  return (
    <div className={styles.wrap}>
      {label && <label className={styles.label}>{label}</label>}

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={styles.select}
      >
        <option value="">-- Select --</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
