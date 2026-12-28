"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiPost } from "../_lib/api";
import styles from "../(auth)/auth.module.css";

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
    <main className={styles.page}>
      <div className={styles.shell} style={{ maxWidth: 440, gridTemplateColumns: "1fr" }}>
        <section className={styles.card}>
          <header className={styles.heading}>
            <h1>{user ? `Hello, ${user.name}` : "Loading…"}</h1>
            {user && <p>{user.email} · {user.plan} plan</p>}
          </header>
          {error && <p className={styles.error} role="alert">{error}</p>}
          {user && <button className={styles.submit} onClick={logout}>Log out</button>}
        </section>
      </div>
    </main>
  );
}
