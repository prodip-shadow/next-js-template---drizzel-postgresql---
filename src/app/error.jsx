"use client";

import Link from "next/link";
import { AlertCircle, RotateCcw } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function ErrorPage({ reset }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-12 text-foreground">
      <div className="w-full max-w-[400px]">
        <div className="mb-6 flex flex-col items-center text-center">
          <h1 className="text-2xl font-medium tracking-tight text-foreground">
            Something went wrong
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            An unexpected error occurred while loading this page.
          </p>
        </div>

        <Card className="py-0 shadow-xs">
          <CardContent className="space-y-4 p-6">
            <Alert variant="destructive">
              <AlertCircle />
              <AlertDescription>
                Please try again or return to the home page.
              </AlertDescription>
            </Alert>
            <div className="flex flex-col gap-2.5">
              <Button type="button" onClick={() => reset()} className="w-full">
                <RotateCcw className="size-3.5 stroke-[1.5]" />
                <span>Try again</span>
              </Button>
              <Link
                href="/"
                className={cn(buttonVariants({ variant: "outline" }), "w-full")}
              >
                Back to home
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
