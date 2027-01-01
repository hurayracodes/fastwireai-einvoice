import { Suspense } from "react";
import DashboardNav from "../components/dashboard/DashboardNav";

export const metadata = { robots: { index: false } };

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-dvh bg-[linear-gradient(180deg,#d9effb_0%,#e2edfb_35%,#e9e7f9_60%,#f0def7_85%,#cbd5f8_100%)] scheme-light">
      <Suspense fallback={<div className="h-16" />}>
        <DashboardNav />
      </Suspense>
      <div className="md:pl-20">{children}</div>z
    </div>
  );
}