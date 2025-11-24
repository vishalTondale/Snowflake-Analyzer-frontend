import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

export const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 60000
});

export const login = (payload) => apiClient.post("/auth/login", payload);
export const listDatabases = (token) =>
  apiClient.get("/meta/databases", { headers: { Authorization: `Bearer ${token}` }});
export const accountAnalysis = (token) =>
  apiClient.get("/analysis/account", { headers: { Authorization: `Bearer ${token}` }});
export const databaseAnalysis = (token, db) =>
  apiClient.get(`/analysis/database/${encodeURIComponent(db)}`, { headers: { Authorization: `Bearer ${token}` }});
