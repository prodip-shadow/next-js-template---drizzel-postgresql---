import { Suspense } from "react";
import { UI_CONFIG } from "@/lib/config";

/**
 * Universal Suspense wrapper controlled by `UI_CONFIG.enableSuspenseFallback`.
 * Pass `showFallback={false}` to opt out for a specific boundary.
 */
export function SuspenseBoundary({
  children,
  fallback = null,
  showFallback = UI_CONFIG.enableSuspenseFallback,
}) {
  return (
    <Suspense fallback={showFallback ? fallback : null}>{children}</Suspense>
  );
}
