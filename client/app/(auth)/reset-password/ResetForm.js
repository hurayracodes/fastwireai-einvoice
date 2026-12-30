"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "../../lib/api";
import PasswordField from "../../components/auth/PasswordField";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";

export default function ResetForm() {
  const router = useRouter();
  const token = useRef("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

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
    if (!token.current) return setError("Open the reset link from your email again.");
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
    <form className="grid gap-3.5" onSubmit={handleSubmit}>
      <PasswordField label="New password" autoComplete="new-password" showRules />
      <Alert>{error}</Alert>
      <Button disabled={busy}>{busy ? "Saving…" : "Update password"}</Button>
    </form>
  );
}
