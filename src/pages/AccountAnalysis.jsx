import React, { useContext, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import { accountAnalysis } from "../api/apiService";
import Loader from "../components/Loader/Loader";
import ScoreCard from "../components/ScoreCard/ScoreCard";

import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Pie, Bar, Doughnut } from "react-chartjs-2";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";

import styles from "./AccountAnalysis.module.css";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function AccountAnalysis() {
  const { token } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  const safe = (value, fallback) => (value !== undefined && value !== null ? value : fallback);

  useEffect(() => {
    async function run() {
      setLoading(true);
      try {
        const res = await accountAnalysis(token);
        setData(res.data);
      } catch (e) {
        alert("Analysis failed: " + (e?.response?.data?.detail || e.message));
      } finally {
        setLoading(false);
      }
    }
    run();
  }, []);

  if (loading) return <Loader />;
  if (!data) return <div className={styles.noData}>No data available</div>;

  // ============================
  // SAFE VALUES FOR CHARTS
  // ============================
  const security = safe(data?.scores?.security_score, 0);
  const cost = safe(data?.scores?.cost_score, 0);
  const storage = safe(data?.scores?.storage_score, 0);

  const pieData = {
    labels: ["Security", "Cost", "Storage"],
    datasets: [
      {
        data: [security, cost, storage],
        backgroundColor: ["#3b82f6", "#22c55e", "#eab308"], // BLUE / GREEN / YELLOW
      },
    ],
  };

  const barData = {
    labels: ["Security", "Cost", "Storage"],
    datasets: [
      {
        label: "Scores",
        data: [security, cost, storage],
        backgroundColor: ["#14b8a6", "#f97316", "#8b5cf6"], // TEAL / ORANGE / PURPLE
      },
    ],
  };

  const donutData = {
    labels: ["Total Score"],
    datasets: [
      {
        data: [safe(data.summary_score, 0), 100 - safe(data.summary_score, 0)],
        backgroundColor: ["#ef4444", "#1f2937"], // RED + DARK
      },
    ],
  };

  // PDF DOWNLOAD
  const downloadPDF = async () => {
    const element = document.getElementById("report-section");
    const canvas = await html2canvas(element, { scale: 2 });
    const img = canvas.toDataURL("image/png");

    const pdf = new jsPDF("p", "mm", "a4");
    const width = pdf.internal.pageSize.getWidth();
    const height = (canvas.height * width) / canvas.width;
    pdf.addImage(img, "PNG", 0, 0, width, height);
    pdf.save("account-analysis.pdf");
  };

  // CSV EXPORT
  const exportCSV = () => {
    const rows = [
      ["Metric", "Value"],
      ["Summary Score", safe(data.summary_score, "N/A")],
      ["Security Score", security],
      ["Cost Score", cost],
      ["Storage Score", storage],
      ["Monthly Est. Cost", safe(data.monthly_estimated_cost, "N/A")],
      ["Monthly Savings", safe(data.estimated_monthly_savings, "N/A")],
    ];

    let csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "account-analysis.csv";
    a.click();
  };

  return (
    <div className={styles.page}>
      <div className={styles.floatingIcons}>
        <div className={styles.iconBox}>🔒</div>
        <div className={styles.iconBox}>📦</div>
        <div className={styles.iconBox}>💰</div>
      </div>

      <h1 className={styles.heading}>Snowflake Account Analysis</h1>
      <p className={styles.subheading}>
        Deep dashboard insights across Security • Cost • Storage • Governance
      </p>

      {/* BUTTONS */}
      <div className={styles.actionRow}>
        <button onClick={downloadPDF} className={styles.btn}>Download PDF</button>
        <button onClick={exportCSV} className={styles.btn}>Export CSV</button>
      </div>

      <div id="report-section">
        {/* SCORE CARDS */}
        <div className={styles.scoreRow}>
          <ScoreCard title="Overall Score" value={safe(data.summary_score, 0)} />
          <ScoreCard title="Security Score" value={security} />
          <ScoreCard title="Cost Score" value={cost} />
          <ScoreCard title="Storage Score" value={storage} />
        </div>

        {/* CHARTS */}
        <div className={styles.chartsGrid}>
          <div className={styles.chartBox}>
            <h3>Score Distribution</h3>
            <Pie data={pieData} />
          </div>

          <div className={styles.chartBox}>
            <h3>Score Comparison</h3>
            <Bar data={barData} />
          </div>

          <div className={styles.chartBox}>
            <h3>Overall Score</h3>
            <Doughnut data={donutData} />
          </div>
        </div>

        {/* KEY FINDINGS */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Key Findings</h2>
          <ul className={styles.list}>
            {safe(data.issues, []).map((i, idx) => (
              <li key={idx} className={styles.listItem}>{i}</li>
            ))}
          </ul>
        </div>

        {/* RECOMMENDATIONS */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Recommendations</h2>
          <ul className={styles.list}>
            {safe(data.recommendations, []).map((r, idx) => (
              <li key={idx} className={styles.listItem}>{r}</li>
            ))}
          </ul>
        </div>

        {/* COST SUMMARY */}
        <div className={styles.costBox}>
          <p><strong>Estimated Monthly Cost:</strong> {safe(data.monthly_estimated_cost, "N/A")}</p>
          <p><strong>Estimated Monthly Savings:</strong> {safe(data.estimated_monthly_savings, "N/A")}</p>
        </div>
      </div>
    </div>
  );
}
