import Link from "next/link";
import styles from "../auth.module.css";

export default function AuthShell({ title, subtitle, children, footer }) {
  return (
    <main className={styles.page}>
      <div className={styles.shell}>
        <aside className={styles.aside}>
          <strong>fastwireAI E-Invoice System</strong>
          <h2>Describe the work.<br />Get the invoice.</h2>
          <p className={styles.prompt}>
            “10 hours of consulting for Acme Corp at $120/hour, due in 30 days”
          </p>
          <div className={styles.invoice}>
            <span className={styles.muted}>Example invoice · Acme Corp</span>
            <div className={styles.line}><span>Consulting, 10 h × $120</span><span>$1,200.00</span></div>
            <div className={`${styles.line} ${styles.total}`}><span>Total (before tax)</span><span>$1,200.00</span></div>
            <span className={styles.muted}>Due in 30 days</span>
          </div>
        </aside>

        <section className={styles.card}>
          <Link href="/" className={styles.brand}>fastwireAI E-Invoice System</Link>
          <header className={styles.heading}>
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </header>
          {children}
          {footer && <p className={styles.footer}>{footer}</p>}
        </section>
      </div>
    </main>
  );
}
