"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { apiGet, apiPost } from "../../lib/api";
import { topLinks, sideLinks, bottomLinks } from "./navItems";
import Icon from "./Icon";

const railItem = "group relative grid size-10 cursor-pointer place-items-center rounded-xl transition";
const idle = "text-[#04052e] hover:bg-slate-100";
const active = "bg-[#04052e] text-white";

// Name that appears next to an icon on hover or keyboard focus
function Tip({ text }) {
  return (
    <span className="pointer-events-none absolute left-full ml-3 whitespace-nowrap rounded-lg bg-[#04052e] px-2.5 py-1.5 text-xs font-semibold text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
      {text}
    </span>
  );
}

export default function DashboardNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [menu, setMenu] = useState(false); // mobile menu
  const [account, setAccount] = useState(false); // user dropdown

  useEffect(() => {
    apiGet("/me")
      .then((res) => setUser(res.user))
      .catch((err) => err.status === 401 && router.replace("/login"));
  }, [router]);

  const isActive = (href) => (href === "/dashboard" ? pathname === href : pathname.startsWith(href));
  const close = () => {
    setMenu(false);
    setAccount(false);
  };

  async function logout() {
    try {
      await apiPost("/logout");
      router.replace("/login");
    } catch (err) {
      if (err.status === 401) router.replace("/login");
      else window.alert(err.message);
    }
  }

  const railLink = ({ name, href, icon }) => (
    <Link key={href} href={href} aria-label={name} className={`${railItem} ${isActive(href) ? active : idle}`}>
      <Icon name={icon} />
      <Tip text={name} />
    </Link>
  );

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 px-4 backdrop-blur-md text-[#04052e]">
        <Link href="/dashboard" className="text-lg font-extrabold uppercase tracking-wide text-[#ac074c]">FastwireAI</Link>

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-2xl bg-white p-1.5 shadow-sm md:flex">
          {topLinks.map(({ name, href, icon }) => (
            <Link key={href} href={href} className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold lg:px-4 ${isActive(href) ? active : idle}`}>
              <Icon name={icon} className="size-4" />
              {name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="relative">
            <button type="button" onClick={() => setAccount(!account)} aria-expanded={account} aria-label="Account menu"
              className="flex cursor-pointer items-center gap-2 rounded-2xl bg-white py-1.5 pl-1.5 pr-3 shadow-sm">
              <span className="grid size-8 place-items-center rounded-full bg-[#04052e] text-xs font-bold uppercase text-white">
                {user?.name?.slice(0, 2) || "…"}
              </span>
              <span className="hidden text-left leading-tight xl:block">
                <span className="block text-sm font-semibold">{user?.name}</span>
                <span className="block text-xs text-slate-500">{user?.email}</span>
              </span>
              <Icon name="down" className="size-4" />
            </button>

            {account && (
              <div className="absolute right-0 top-full mt-2 w-44 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-lg">
                <Link href="/dashboard/settings" onClick={close} className="block rounded-xl px-3 py-2 text-sm font-semibold hover:bg-slate-100">Settings</Link>
                <button type="button" onClick={logout} className="block w-full cursor-pointer rounded-xl px-3 py-2 text-left text-sm font-semibold hover:bg-slate-100">Log out</button>
              </div>
            )}
          </div>

          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu" className="cursor-pointer rounded-xl bg-white p-2.5 shadow-sm md:hidden">
            <Icon name="menu" />
          </button>
        </div>
      </header>

      {/* Left icon rail: tablet and desktop */}
      <aside className="fixed bottom-3 left-3 top-20 z-20 hidden w-14 flex-col items-center justify-between py-2 md:flex">
        <nav aria-label="Tools" className="grid gap-1 rounded-2xl bg-white p-1.5 shadow-sm">
          {sideLinks.map(railLink)}
        </nav>
        <div className="grid gap-1 rounded-2xl bg-white p-1.5 shadow-sm">
          {bottomLinks.map(railLink)}
          <button type="button" onClick={logout} aria-label="Log out" className={`${railItem} ${idle}`}>
            <Icon name="logout" />
            <Tip text="Log out" />
          </button>
        </div>
      </aside>

      {/* Mobile menu: all links with names */}
      {menu && (
        <nav aria-label="Mobile" className="fixed inset-x-3 top-16 z-30 grid max-h-[75dvh] grid-cols-2 gap-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-lg md:hidden">
          {[...topLinks, ...sideLinks, ...bottomLinks].map(({ name, href, icon }) => (
            <Link key={href} href={href} onClick={close} className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold ${isActive(href) ? active : idle}`}>
              <Icon name={icon} className="size-4" />
              {name}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}