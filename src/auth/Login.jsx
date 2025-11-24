import React, { useState, useContext } from "react";
import { login as loginApi } from "../api/apiService";
import AuthContext from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import { ShieldCheck, Box, Lock, User, Database } from "lucide-react";

import styles from "./Login.module.css";

export default function Login() {
  const [form, setForm] = useState({
    account: "",
    username: "",
    password: "",
    warehouse: "",
    role: ""
  });

  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const nav = useNavigate();

  const change = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async () => {
    if (!form.account || !form.username || !form.password) {
      alert("Please fill all required fields.");
      return;
    }

    setLoading(true);
    try {
      const res = await loginApi(form);
      login(res.data.token);
      nav("/");
    } catch (e) {
      alert("Login failed: " + (e?.response?.data?.detail || e.message));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      {/* Floating Icons */}
      <div className={styles.floating1}>
        <Box size={48} />
      </div>
      <div className={styles.floating2}>
        <ShieldCheck size={48} />
      </div>

      <div className={styles.card}>
        <h2 className={styles.title}>Connect to Snowflake</h2>
        <p className={styles.subtitle}>
          Securely authenticate to access your Snowflake account insights.
        </p>

        <div className={styles.formGroup}>
          <User className={styles.icon} size={20} />
          <input
            className={styles.input}
            name="account"
            placeholder="Account Identifier"
            value={form.account}
            onChange={change}
          />
        </div>

        <div className={styles.formGroup}>
          <User className={styles.icon} size={20} />
          <input
            className={styles.input}
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={change}
          />
        </div>

        <div className={styles.formGroup}>
          <Lock className={styles.icon} size={20} />
          <input
            type="password"
            className={styles.input}
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={change}
          />
        </div>

        <div className={styles.formGroup}>
          <Database className={styles.icon} size={20} />
          <input
            className={styles.input}
            name="warehouse"
            placeholder="Warehouse (optional)"
            value={form.warehouse}
            onChange={change}
          />
        </div>

        <div className={styles.formGroup}>
          <Database className={styles.icon} size={20} />
          <input
            className={styles.input}
            name="role"
            placeholder="Role (optional)"
            value={form.role}
            onChange={change}
          />
        </div>

        <button
          className={styles.button}
          onClick={submit}
          disabled={loading}
        >
          {loading ? (
            <div className={styles.loader}></div>
          ) : (
            "Connect"
          )}
        </button>

        <p className={styles.note}>
          Your credentials are not stored. Connection is encrypted.
        </p>
      </div>
    </div>
  );
}
