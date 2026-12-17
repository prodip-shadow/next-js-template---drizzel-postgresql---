"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { PasswordInput } from "@/components/auth/password-input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { resetPasswordAction } from "@/modules/auth/auth.actions";

export function ResetPasswordForm({ token = "" }) {
  const [isPending, startTransition] = useTransition();
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);

  if (!token) {
    return (
      <div className="space-y-4 text-center">
        <Alert variant="destructive">
          <AlertCircle />
          <AlertDescription>
            This password reset link is missing a valid token.
          </AlertDescription>
        </Alert>
        <Link
          href="/forgot-password"
          className={cn(buttonVariants({ variant: "outline" }), "w-full")}
        >
          Request a new reset link
        </Link>
      </div>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    startTransition(async () => {
      const res = await resetPasswordAction({
        token,
        password,
        passwordConfirmation,
      });

      if (!res.success) {
        setError(res.message || "Unable to reset password.");
        return;
      }

      setPassword("");
      setPasswordConfirmation("");
      setCompleted(true);
    });
  }

  if (completed) {
    return (
      <div className="space-y-4 text-center">
        <Alert>
          <CheckCircle2 />
          <AlertDescription>
            Your password has been reset. You can now log in with your new
            password.
          </AlertDescription>
        </Alert>
        <Link href="/login" className={cn(buttonVariants(), "w-full")}>
          Go to log in
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error ? (
        <Alert variant="destructive">
          <AlertCircle />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="reset-password">New password</Label>
        <PasswordInput
          id="reset-password"
          name="password"
          autoComplete="new-password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isPending}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="reset-password-confirmation">Confirm new password</Label>
        <PasswordInput
          id="reset-password-confirmation"
          name="passwordConfirmation"
          autoComplete="new-password"
          placeholder="Confirm new password"
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          disabled={isPending}
          required
        />
      </div>

      <Button type="submit" disabled={isPending} className="w-full">
        {isPending ? <Spinner /> : null}
        Reset password
      </Button>

      <p className="pt-1 text-center text-sm text-muted-foreground">
        Back to{" "}
        <Link
          href="/login"
          className="font-medium text-foreground underline underline-offset-4 transition-colors hover:text-foreground/80"
        >
          Log in
        </Link>
      </p>
    </form>
  );
}
