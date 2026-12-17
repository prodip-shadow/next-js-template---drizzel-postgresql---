"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import {
  resendVerificationEmailAction,
  verifyEmailAction,
} from "@/modules/auth/auth.actions";

export function VerifyEmailCard({ token = "" }) {
  const [status, setStatus] = useState(token ? "verifying" : "idle");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [resendMessage, setResendMessage] = useState("");
  const [isResendPending, startResendTransition] = useTransition();
  const hasVerifiedRef = useRef(false);

  useEffect(() => {
    if (!token || hasVerifiedRef.current) return;
    hasVerifiedRef.current = true;

    let cancelled = false;
    (async () => {
      const res = await verifyEmailAction({ token });
      if (cancelled) return;

      if (!res.success) {
        setError(res.message || "Invalid or expired verification link.");
        setStatus("error");
        return;
      }

      setStatus("verified");
    })();

    return () => {
      cancelled = true;
    };
  }, [token]);

  function handleResend(e) {
    e.preventDefault();
    setError("");
    setResendMessage("");

    startResendTransition(async () => {
      const res = await resendVerificationEmailAction({ email });
      if (!res.success) {
        setError(res.message || "Unable to resend verification email.");
        return;
      }

      setResendMessage(
        "If an unverified account exists for this email, a new verification link has been sent."
      );
      setEmail("");
    });
  }

  if (status === "verifying") {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-6">
        <Spinner className="size-5 text-muted-foreground" />
      </div>
    );
  }

  if (status === "verified") {
    return (
      <div className="space-y-4 text-center">
        <Alert>
          <CheckCircle2 />
          <AlertDescription>
            Your email address has been verified. You can now log in.
          </AlertDescription>
        </Alert>
        <Link href="/login" className={cn(buttonVariants(), "w-full")}>
          Go to log in
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {error ? (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      {resendMessage ? (
        <Alert>
          <CheckCircle2 />
          <AlertDescription>{resendMessage}</AlertDescription>
        </Alert>
      ) : null}

      <form onSubmit={handleResend} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="verify-email">Email address</Label>
          <Input
            id="verify-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="email@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isResendPending}
            required
          />
        </div>

        <Button type="submit" disabled={isResendPending} className="w-full">
          {isResendPending ? <Spinner /> : null}
          Resend verification email
        </Button>
      </form>

      <p className="pt-1 text-center text-sm text-muted-foreground">
        Already verified?{" "}
        <Link
          href="/login"
          className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-foreground/80"
        >
          Log in
        </Link>
      </p>
    </div>
  );
}
