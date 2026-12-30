import Link from "next/link";
import AuthShell from "../../components/auth/AuthShell";
import LoginForm from "./LoginForm";

export const metadata = { title: "Welcome back | fastwireAI E-Invoice System" };

export default function Page() {
  return (
    <AuthShell title="Welcome back" subtitle="Log in to your invoices." footer={<>New here? <Link href="/signup">Create account</Link></>}>
      <LoginForm />
    </AuthShell>
  );
}
