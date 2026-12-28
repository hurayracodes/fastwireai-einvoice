import Link from "next/link";
import AuthShell from "../_components/AuthShell";
import LoginForm from "./LoginForm";

export const metadata = { title: "Log in | fastwireAI E-Invoice System" };

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to your invoices."
      footer={<>New here? <Link href="/signup">Create account</Link></>}
    >
      <LoginForm />
    </AuthShell>
  );
}
