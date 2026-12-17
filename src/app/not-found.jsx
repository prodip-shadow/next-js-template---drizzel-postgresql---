import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/components/shared/brand-logo";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 py-12 text-foreground">
      <div className="w-full max-w-[400px]">
        <div className="mb-6 flex flex-col items-center text-center">
          <Link
            href="/"
            aria-label="Home"
            className="mb-4 inline-flex items-center justify-center rounded-xl border border-border bg-card p-2.5 shadow-xs"
          >
            <BrandLogo size={36} className="h-9 w-9" priority />
          </Link>
          <Badge variant="outline" className="mb-2">
            404
          </Badge>
          <h1 className="text-2xl font-medium tracking-tight text-foreground">
            Page not found
          </h1>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            The page you are looking for does not exist or has been moved.
          </p>
        </div>

        <Card className="py-0 shadow-xs">
          <CardContent className="flex flex-col gap-2.5 p-6">
            <Link href="/" className={cn(buttonVariants(), "w-full")}>
              <ArrowLeft className="size-3.5 stroke-[1.5]" />
              <span>Back to home</span>
            </Link>
            <Link
              href="/dashboard"
              className={cn(buttonVariants({ variant: "outline" }), "w-full")}
            >
              Go to dashboard
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
