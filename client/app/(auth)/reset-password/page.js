import Link from "next/link";
import AuthShell from "../_components/AuthShell";
import ResetForm from "./ResetForm";

export const metadata = {
  title: "Reset password | fastwireAI E-Invoice System",
  robots: { index: false },
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Set a new password"
      subtitle="Choose a strong password."
      footer={<Link href="/login">Back to log in</Link>}
    >
      <ResetForm />
    </AuthShell>
  );
}
