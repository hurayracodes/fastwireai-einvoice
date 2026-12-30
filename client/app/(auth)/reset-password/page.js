import Link from "next/link";
import AuthShell from "../../components/auth/AuthShell";
import ResetForm from "./ResetForm";

export const metadata = { title: "Set a new password | fastwireAI E-Invoice System" };

export default function Page() {
  return (
    <AuthShell title="Set a new password" subtitle="Choose a strong password." footer={<Link href="/login">Back to log in</Link>}>
      <ResetForm />
    </AuthShell>
  );
}
