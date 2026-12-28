"use client";

import { useState } from "react";
import { apiPost } from "../../_lib/api";
import styles from "../auth.module.css";

export default function ForgotForm() {
  const [error, setError] = useState("");
  const [done, setDone] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const { email } = Object.fromEntries(new FormData(e.currentTarget));
    setError("");
    setDone("");
    setBusy(true);
    try {
      const data = await apiPost("/forgot-password", { email });
      setDone(data.message);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label}>
        Email
        <input className={styles.input} type="email" name="email" autoComplete="email" required />
      </label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      {done && <p className={styles.success} role="status">{done}</p>}
      <button className={styles.submit} disabled={busy}>{busy ? "Sending…" : "Send reset link"}</button>
    </form>
  );
}
