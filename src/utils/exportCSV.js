// src/utils/exportCSV.js
export function exportReportsToCSV(reports = [], filename = "database_analysis.csv") {
  if (!reports || reports.length === 0) return;
  const header = ["Database","Storage(GB)","Score","Issues","Recommendations"];
  const rows = reports.map(r => [
    r.database,
    r.storage_gb,
    r.summary_score,
    (r.issues || []).join("; "),
    (r.recommendations || []).join("; ")
  ]);
  const csv = [header, ...rows].map(r => r.map(c => `"${String(c).replace(/"/g,'""')}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
