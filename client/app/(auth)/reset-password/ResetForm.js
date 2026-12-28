"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "../../_lib/api";
import PasswordField from "../_components/PasswordField";
import styles from "../auth.module.css";

export default function ResetForm() {
  const router = useRouter();
  const token = useRef("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Read the token, then remove it from the address bar
  useEffect(() => {
    const found = new URLSearchParams(window.location.hash.slice(1)).get("token");
    if (found) {
      token.current = found;
      window.history.replaceState(null, "", window.location.pathname);
    }
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    const { password } = Object.fromEntries(new FormData(e.currentTarget));
    if (!token.current) {
      setError("Open the reset link from your email again.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      await apiPost("/reset-password", { token: token.current, password });
      router.push("/login");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <PasswordField label="New password" autoComplete="new-password" showRules />
      {error && <p className={styles.error} role="alert">{error}</p>}
      <button className={styles.submit} disabled={busy}>{busy ? "Saving…" : "Update password"}</button>
    </form>
  );
}
