import { AuthShell } from "@/components/auth/auth-shell";
import { ResetPasswordForm } from "@/components/auth/reset-password-form";
import { SuspenseBoundary } from "@/components/shared/suspense-boundary";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Reset password",
};

async function ResetPasswordContent({ searchParams }) {
  const params = await searchParams;
  const token = typeof params?.token === "string" ? params.token : "";
  return <ResetPasswordForm token={token} />;
}

function ResetPasswordFallback() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-9 w-full" />
    </div>
  );
}

export default function ResetPasswordPage({ searchParams }) {
  return (
    <AuthShell
      title="Reset your password"
      description="Enter a new password for your account"
    >
      <SuspenseBoundary fallback={<ResetPasswordFallback />}>
        <ResetPasswordContent searchParams={searchParams} />
      </SuspenseBoundary>
    </AuthShell>
  );
}
