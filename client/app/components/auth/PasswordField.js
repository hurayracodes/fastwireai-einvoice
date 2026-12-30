"use client";

import { useState } from "react";
import Input from "../ui/Input";

export default function PasswordField({ label = "Password", showRules = false, ...props }) {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState("");
  const rules = [
    ["8+ characters", value.length >= 8],
    ["Uppercase letter", /[A-Z]/.test(value)],
    ["Lowercase letter", /[a-z]/.test(value)],
    ["Number", /[0-9]/.test(value)],
  ];

  return (
    <>
      <Input
        {...props}
        label={label}
        name="password"
        type={visible ? "text" : "password"}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        maxLength={128}
        required
        action={
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            className="absolute inset-y-1.5 right-2 cursor-pointer rounded-xl px-2 text-sm text-slate-600"
          >
            {visible ? "Hide" : "Show"}
          </button>
        }
      />
      {showRules && (
        <ul className="grid grid-cols-2 gap-1 text-xs text-slate-500">
          {rules.map(([text, ok]) => (
            <li key={text} className={ok ? "font-semibold text-emerald-700" : ""}>
              {ok ? "✓" : "○"} {text}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
