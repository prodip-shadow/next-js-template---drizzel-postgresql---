import { AuthShell } from "@/components/auth/auth-shell";
import { VerifyEmailCard } from "@/components/auth/verify-email-card";
import { SuspenseBoundary } from "@/components/shared/suspense-boundary";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata = {
  title: "Verify email",
};

async function VerifyEmailContent({ searchParams }) {
  const params = await searchParams;
  const token = typeof params?.token === "string" ? params.token : "";
  return <VerifyEmailCard token={token} />;
}

function VerifyEmailFallback() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-9 w-full" />
      <Skeleton className="h-9 w-full" />
    </div>
  );
}

export default function VerifyEmailPage({ searchParams }) {
  return (
    <AuthShell
      title="Verify your email"
      description="Confirm your email address or request a new verification link"
    >
      <SuspenseBoundary fallback={<VerifyEmailFallback />}>
        <VerifyEmailContent searchParams={searchParams} />
      </SuspenseBoundary>
    </AuthShell>
  );
}
