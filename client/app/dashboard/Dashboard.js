"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiPost } from "../lib/api";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    apiGet("/me")
      .then((data) => setUser(data.user))
      .catch((err) => (err.status === 401 ? router.replace("/login") : setError(err.message)));
  }, [router]);

  async function logout() {
    try {
      await apiPost("/logout");
      router.replace("/login");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="grid min-h-dvh place-items-center bg-slate-100 p-4 text-slate-900 scheme-light">
      <section className="w-full max-w-md space-y-4 rounded-3xl bg-white p-6 text-center shadow-lg">
        <header>
          <h1 className="text-2xl font-bold">{user ? `Hello, ${user.name}` : "Loading…"}</h1>
          {user && <p className="text-sm text-slate-600">{user.email} · {user.plan} plan</p>}
        </header>
        <Alert>{error}</Alert>
        {user && <Button onClick={logout}>Log out</Button>}
      </section>
    </main>
  );
}
