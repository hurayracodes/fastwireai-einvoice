export default function Alert({ type = "error", children }) {
  if (!children) return null;
  const color = type === "success" ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-800";
  return (
    <p role={type === "error" ? "alert" : "status"} className={`rounded-xl px-4 py-2.5 text-center text-sm ${color}`}>
      {children}
    </p>
  );
}
