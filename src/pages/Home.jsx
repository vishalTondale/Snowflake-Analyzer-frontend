import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthContext from "../context/AuthContext";
import styles from "./Home.module.css";
import Lottie from "lottie-react";

import cubeAnim from "../assets/animations/cube.json";
import dbAnim from "../assets/animations/database.json";
import securityAnim from "../assets/animations/security.json";

export default function Home() {
  const nav = useNavigate();
  const { logout } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1200);
  }, []);

  if (loading) {
    return (
      <div className={styles.loaderScreen}>
        <div className={styles.skeletonCard}></div>
        <div className={styles.skeletonLine}></div>
        <div className={styles.skeletonLine}></div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      
      {/* TOP BAR */}
      <div className={styles.topBar}>
        <div className={styles.logo}>SnowInsight</div>
        <button className={styles.logout} onClick={() => { logout(); nav("/login"); }}>
          Logout
        </button>
      </div>

      {/* MAIN CENTER CONTENT */}
      <div className={styles.centerBox}>

        <h1 className={styles.heading}>
          Futuristic Snowflake Intelligence
        </h1>

        <p className={styles.sub}>
          Analyze your Snowflake environment using AI-powered insights, automated 
          governance checks, futuristic dashboards, and real-time cost monitoring.
        </p>

        {/* ANIMATION ROW */}
        <div className={styles.animationRow}>
          <div className={styles.animWrap}>
            <Lottie animationData={cubeAnim} className={styles.anim} />
            <p className={styles.animLabel}>Account Architecture</p>
          </div>

          <div className={styles.animWrap}>
            <Lottie animationData={dbAnim} className={styles.anim} />
            <p className={styles.animLabel}>Database Intelligence</p>
          </div>

          <div className={styles.animWrap}>
            <Lottie animationData={securityAnim} className={styles.anim} />
            <p className={styles.animLabel}>Security Posture</p>
          </div>
        </div>

        {/* BIG ACTION BUTTONS */}
        <div className={styles.actionButtons}>
          <button className={styles.neonBtn} onClick={() => nav("/account")}>
            🚀 Start Account Analysis
          </button>

          <button className={styles.neonBtn} onClick={() => nav("/database")}>
            🧠 Start Database Analysis
          </button>
        </div>

        {/* FEATURE BOX */}
        <div className={styles.featureBox}>
          <h3>What SnowInsight Can Do</h3>
          <ul>
            <li>✔ Detect risky permissions, unused roles & rights</li>
            <li>✔ Identify warehouses burning high cost</li>
            <li>✔ Highlight storage waste & retention issues</li>
            <li>✔ Reveal unused tables, schemas & databases</li>
            <li>✔ Provide security posture grade (A–F)</li>
            <li>✔ Predict future Snowflake cost with AI</li>
          </ul>
        </div>

      </div>
    </div>
  );
}
