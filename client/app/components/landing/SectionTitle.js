export default function SectionTitle({ title, highlight, text }) {
  return (
    <header className="mx-auto mb-10 max-w-2xl text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
        {title} <span className="text-[#ac074c]">{highlight}</span>
      </h2>
      {text && <p className="mt-3 text-slate-600">{text}</p>}
    </header>
  );
}
