import React from "react";
import styles from "./ErrorDisplay.module.css";

export default function ErrorDisplay({ message }) {
  if (!message) return null;
  return <div className={styles.error}>{message}</div>;
}
