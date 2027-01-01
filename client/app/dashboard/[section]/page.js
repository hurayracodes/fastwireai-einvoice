import { Suspense } from "react";
import { notFound } from "next/navigation";
import { topLinks, sideLinks, bottomLinks } from "../../components/dashboard/navItems";

// One placeholder page for every menu item that is not built yet
const pages = [...topLinks, ...sideLinks, ...bottomLinks].filter((l) => l.href !== "/dashboard");
const slug = (href) => href.split("/").pop();

export function generateStaticParams() {
  return pages.map((l) => ({ section: slug(l.href) }));
}

async function Section({ params }) {
  const { section } = await params;
  const page = pages.find((l) => slug(l.href) === section);
  if (!page) notFound();

  return (
    <main className="px-4 py-8 text-[#04052e]">
      <h1 className="text-2xl font-bold">{page.name}</h1>
      <p className="mt-2 text-slate-600">Coming soon.</p>
    </main>
  );
}

export default function Page({ params }) {
  return (
    <Suspense>
      <Section params={params} />
    </Suspense>
  );
}