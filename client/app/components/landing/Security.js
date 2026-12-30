import SectionTitle from "./SectionTitle";

const items = [
  ["Hashed passwords", "Passwords are stored as Argon2 hashes, never as plain text."],
  ["Protected sessions", "HttpOnly cookies and CSRF protection."],
  ["Login protection", "Rate limits and temporary account lock."],
  ["Two-step login", "Multi-factor authentication is coming soon."],
];

export default function Security() {
  return (
    <section className="py-16">
      <SectionTitle title="Built With" highlight="Security in Mind" />
      <div className="grid gap-6 rounded-4xl bg-[#04052e] p-8 text-white sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([name, text]) => (
          <div key={name}>
            <h3 className="font-bold text-[#dcc99f]">{name}</h3>
            <p className="mt-2 text-sm text-slate-300">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
