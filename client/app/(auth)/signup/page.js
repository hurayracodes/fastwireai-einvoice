import Link from "next/link";
import AuthShell from "../_components/AuthShell";
import SignupForm from "./SignupForm";

export const metadata = { title: "Create account | fastwireAI E-Invoice System" };

export default function SignupPage() {
  return (
    <AuthShell
      title="Create account"
      subtitle="Start invoicing in minutes."
      footer={<>Already have an account? <Link href="/login">Log in</Link></>}
    >
      <SignupForm />
    </AuthShell>
  );
}
