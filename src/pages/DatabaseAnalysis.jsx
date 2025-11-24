// src/pages/DatabaseAnalysis.jsx
import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import { listDatabases, databaseAnalysis } from "../api/apiService";
import FloatingIcons from "../components/FloatingIcons";
import BarChart from "../components/charts/BarChart";
import PieChart from "../components/charts/PieChart";
import DonutChart from "../components/charts/DonutChart";
import AnalysisCard from "../components/AnalysisCard";
import { exportReportsToCSV } from "../utils/exportCSV";
import { downloadReportsPDF } from "../utils/exportPDF";
import ScoreCard from "../components/ScoreCard/ScoreCard"; // your animated card
import styles from "../styles/DatabaseAnalysis.module.css";

export default function DatabaseAnalysis() {
  const { token } = useContext(AuthContext);
  const [dbs, setDbs] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await listDatabases(token);
        setDbs(res.data.databases || []);
      } catch (e) {
        alert("Failed to list databases: " + (e?.response?.data?.detail || e.message));
      }
    }
    load();
  }, [token]);

  const toggle = (db) => {
    setSelected(s => s.includes(db) ? s.filter(x=>x!==db) : [...s, db]);
  };

  const analyze = async () => {
    if (selected.length === 0) return alert("Select at least one database");
    setLoading(true);
    try {
      const tmp = [];
      for (const db of selected) {
        const res = await databaseAnalysis(token, db);
        tmp.push(res.data);
      }
      setReports(tmp);
    } catch (e) {
      alert("Analysis failed: " + (e?.response?.data?.detail || e.message));
    } finally {
      setLoading(false);
    }
  };

  // chart palettes - ensure different colors for each DB
  const colorPalettes = [
    ["#00eaff","#7b00ff","#ff66aa"],
    ["#7b00ff","#00eaff","#ffd166"],
    ["#ff6b6b","#4ecdc4","#5567ff"],
    ["#ffd166","#7b00ff","#00eaff"]
  ];

  // aggregated arrays for charts
  const labels = reports.map(r=> r.database);
  const storageValues = reports.map(r=> Number(r.storage_gb) || 0);
  const scoreValues = reports.map(r=> Number(r.summary_score) || 0);

  return (
    <div className={styles.page}>
      <FloatingIcons />

      <div className={styles.container}>
        <h1 className={styles.title}>Database Intelligence Center</h1>
        <p className={styles.subtitle}>Compare multiple databases, inspect storage & security, and export detailed reports.</p>

        <div className={styles.selectorBox}>
          <h3>Select databases</h3>
          <div className={styles.dbList}>
            {dbs.map(d => (
              <label key={d} className={`${styles.dbItem} ${selected.includes(d)?styles.dbItemActive:""}`}>
                <input type="checkbox" checked={selected.includes(d)} onChange={()=>toggle(d)} />
                <span className={styles.dbName}>{d}</span>
              </label>
            ))}
          </div>
          <div style={{marginTop:14, display:"flex", gap:12}}>
            <button className={styles.analyzeBtn} onClick={analyze}>Analyze</button>
            <button className={styles.exportBtn} onClick={()=>exportReportsToCSV(reports)}>Export CSV</button>
            <button className={styles.exportBtn} onClick={()=>downloadReportsPDF(reports)}>Download PDF</button>
          </div>
        </div>

        {loading && <div style={{marginTop:24}}><div style={{color:"#9fb3c9"}}>Running analysis...</div></div>}

        {reports.length > 0 && (
          <div className={styles.reportsSection}>
            <div className={styles.chartsRow}>
              <div className={styles.chartCard}>
                <h4>Storage Comparison (GB)</h4>
                <BarChart labels={labels} values={storageValues} colors={storageValues.map((_,i)=> colorPalettes[i%colorPalettes.length][0])}/>
              </div>

              <div className={styles.chartCard}>
                <h4>Health Score Distribution</h4>
                <PieChart labels={labels} values={scoreValues} colors={labels.map((_,i)=> colorPalettes[i%colorPalettes.length][1])}/>
              </div>
            </div>

            {/* Summary top cards */}
            <div style={{display:"flex", gap:16, marginTop:18, flexWrap:"wrap"}}>
              <ScoreCard title="Overall Average Score" value={ Math.round(scoreValues.reduce((a,b)=>a+b,0)/ (scoreValues.length||1) ) } />
              <AnalysisCard title="Top Storage" value={ Math.max(...storageValues).toFixed(0) } subtitle="GB" />
              <AnalysisCard title="Highest Risk" value={ reports.reduce((a,r)=> (r.scores && r.scores.security_score > a.score ? {db:r.database, score:r.scores.security_score} : a), {db:'-',score:0}).score } />
            </div>

            {/* Detailed per-db reports */}
            {reports.map((r, idx)=> (
              <div className={styles.reportCard} key={r.database}>
                <h3>{r.database}</h3>

                <div className={styles.metricsRow}>
                  <div className={styles.metricBox}>
                    <div className={styles.label}>Storage</div>
                    <div className={styles.value}>{r.storage_gb} GB</div>
                  </div>
                  <div className={styles.metricBox}>
                    <div className={styles.label}>Score</div>
                    <div className={styles.value}>{r.summary_score}</div>
                  </div>
                  <div className={styles.metricBox}>
                    <div className={styles.label}>Estimated Savings</div>
                    <div className={styles.value}>{r.estimated_monthly_savings || "₹0"}</div>
                  </div>
                </div>

                <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:18}}>
                  <div className={styles.sectionCard}>
                    <h4>Top Issues</h4>
                    <ul className={styles.list}>{ (r.issues || []).map((it,i)=><li key={i}>{it}</li>) }</ul>
                  </div>

                  <div className={styles.sectionCard}>
                    <h4>Recommendations</h4>
                    <ul className={styles.list}>{ (r.recommendations || []).map((it,i)=><li key={i}>{it}</li>) }</ul>
                  </div>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}
