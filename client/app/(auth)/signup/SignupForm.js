"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiPost } from "../../lib/api";
import PasswordField from "../../components/auth/PasswordField";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";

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
    <form className="grid gap-3.5" onSubmit={handleSubmit}>
      <Input label="Full name" name="name" autoComplete="name" minLength={2} maxLength={60} required />
      <Input label="Email" type="email" name="email" autoComplete="email" required />
      <PasswordField autoComplete="new-password" showRules />
      <label className="flex gap-2 text-xs text-slate-600">
        <input type="checkbox" required />
        I agree to the Terms and Privacy Policy.
      </label>
      <Alert>{error}</Alert>
      <Button disabled={busy}>{busy ? "Creating account…" : "Create account"}</Button>
    </form>
  );
}
