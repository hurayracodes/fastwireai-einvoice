"use client";

import { useState } from "react";
import { apiPost } from "../../lib/api";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";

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
    <form className="grid gap-3.5" onSubmit={handleSubmit}>
      <Input label="Email" type="email" name="email" autoComplete="email" required />
      <Alert>{error}</Alert>
      <Alert type="success">{done}</Alert>
      <Button disabled={busy}>{busy ? "Sending…" : "Send reset link"}</Button>
    </form>
  );
}
