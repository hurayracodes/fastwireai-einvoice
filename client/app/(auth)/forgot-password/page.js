import Link from "next/link";
import AuthShell from "../../components/auth/AuthShell";
import ForgotForm from "./ForgotForm";

export const metadata = { title: "Forgot password? | fastwireAI E-Invoice System" };

export default function Page() {
  return (
    <AuthShell title="Forgot password?" subtitle="We will email you a reset link." footer={<Link href="/login">Back to log in</Link>}>
      <ForgotForm />
    </AuthShell>
  );
}
