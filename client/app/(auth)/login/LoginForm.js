"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiPost } from "../../_lib/api";
import PasswordField from "../_components/PasswordField";
import styles from "../auth.module.css";

export default function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const { email, password } = Object.fromEntries(new FormData(e.currentTarget));
    setError("");
    setBusy(true);
    try {
      await apiPost("/login", { email, password });
      router.push("/dashboard");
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
      <PasswordField autoComplete="current-password" />
      <div className={styles.row}><Link href="/forgot-password">Forgot password?</Link></div>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.submit} disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
    </form>
  );
}
