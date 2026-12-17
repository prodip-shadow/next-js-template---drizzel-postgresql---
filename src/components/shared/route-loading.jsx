"use client";

import { usePathname } from "next/navigation";
import { isLoadingExcluded } from "@/app/loading-config";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Spinner } from "@/components/ui/spinner";
import { UI_CONFIG } from "@/lib/config";

export function RouteLoading({ variant = "default" }) {
  const pathname = usePathname();

  if (!UI_CONFIG.enableSuspenseFallback) {
    return null;
  }

  if (isLoadingExcluded(pathname)) {
    return null;
  }

  if (variant === "dashboard") {
    return (
      <div className="flex flex-1 flex-col gap-4">
        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
          <Card className="aspect-video p-0">
            <Skeleton className="h-full w-full rounded-none" />
          </Card>
          <Card className="aspect-video p-0">
            <Skeleton className="h-full w-full rounded-none" />
          </Card>
          <Card className="aspect-video p-0">
            <Skeleton className="h-full w-full rounded-none" />
          </Card>
        </div>

        <Card className="min-h-[360px] flex-1 p-0">
          <Skeleton className="h-full min-h-[360px] w-full rounded-none" />
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-[50vh] flex-1 items-center justify-center p-6">
      <Spinner className="size-6 text-muted-foreground" />
    </div>
  );
}
