"use client";

import { useState } from "react";
import styles from "../auth.module.css";

export default function PasswordField({ label = "Password", showRules = false, autoComplete }) {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState("");

  // Same rules as the backend validator
  const rules = [
    ["8+ characters", value.length >= 8],
    ["Uppercase letter", /[A-Z]/.test(value)],
    ["Lowercase letter", /[a-z]/.test(value)],
    ["Number", /[0-9]/.test(value)],
  ];

  return (
    <>
      <label className={styles.label}>
        {label}
        <span className={styles.passwordBox}>
          <input
            className={styles.input}
            type={visible ? "text" : "password"}
            name="password"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            autoComplete={autoComplete}
            minLength={showRules ? 8 : undefined}
            maxLength={128}
            required
          />
          <button type="button" className={styles.toggle} onClick={() => setVisible(!visible)}>
            {visible ? "Hide" : "Show"}
          </button>
        </span>
      </label>
      {showRules && (
        <ul className={styles.rules}>
          {rules.map(([text, ok]) => (
            <li key={text} className={ok ? styles.ok : undefined}>{ok ? "✓" : "○"} {text}</li>
          ))}
        </ul>
      )}
    </>
  );
}
