import Link from "next/link";
import AuthShell from "../_components/AuthShell";
import ForgotForm from "./ForgotForm";

export const metadata = {
  title: "Forgot password | fastwireAI E-Invoice System",
  robots: { index: false },
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Forgot password?"
      subtitle="We will email you a reset link."
      footer={<Link href="/login">Back to log in</Link>}
    >
      <ForgotForm />
    </AuthShell>
  );
}
