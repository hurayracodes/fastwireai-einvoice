"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiPost } from "../../lib/api";
import PasswordField from "../../components/auth/PasswordField";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";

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
    <form className="grid gap-3.5" onSubmit={handleSubmit}>
      <Input label="Email" type="email" name="email" autoComplete="email" required />
      <PasswordField autoComplete="current-password" />
      <Link href="/forgot-password" className="justify-self-end text-sm font-semibold">
        Forgot password?
      </Link>
      <Alert>{error}</Alert>
      <Button disabled={busy}>{busy ? "Logging in…" : "Log in"}</Button>
    </form>
  );
}
