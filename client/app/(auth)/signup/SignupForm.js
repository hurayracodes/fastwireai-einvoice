"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "../../_lib/api";
import PasswordField from "../_components/PasswordField";
import styles from "../auth.module.css";

export default function SignupForm() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const { name, email, password } = Object.fromEntries(new FormData(e.currentTarget));
    setError("");
    setBusy(true);
    try {
      await apiPost("/signup", { name, email, password });
      router.push("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label}>
        Full name
        <input className={styles.input} name="name" autoComplete="name" minLength={2} maxLength={60} required />
      </label>
      <label className={styles.label}>
        Email
        <input className={styles.input} type="email" name="email" autoComplete="email" required />
      </label>
      <PasswordField autoComplete="new-password" showRules />
      <label className={styles.terms}>
        <input type="checkbox" required />
        <span>I agree to the Terms and Privacy Policy.</span>
      </label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.submit} disabled={busy}>{busy ? "Creating account…" : "Create account"}</button>
    </form>
  );
}
