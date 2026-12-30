export default function Input({ label, action, ...props }) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold">
      {label}
      <span className="relative block">
        <input
          {...props}
          className={`h-13 w-full rounded-2xl border-0 bg-white/70 px-4 text-base font-normal outline-none transition focus:bg-white focus:shadow-[0_8px_28px_rgba(56,132,176,0.28)] ${action ? "pr-18" : ""}`}
        />
        {action}
      </span>
    </label>
  );
}
