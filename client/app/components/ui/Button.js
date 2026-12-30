export default function Button({ children, ...props }) {
  return (
    <button
      {...props}
      className="h-13 w-full cursor-pointer rounded-full bg-slate-950 font-semibold text-white transition hover:bg-slate-800 disabled:cursor-wait disabled:opacity-60"
    >
      {children}
    </button>
  );
}
