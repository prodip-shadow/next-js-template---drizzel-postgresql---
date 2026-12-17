/**
 * Routes where the global Suspense loading UI should be disabled (`false`).
 *
 * Examples:
 * - Exact route:   "/login"
 * - Whole section: "/dashboard/settings/*"
 */
export const EXCLUDED_LOADING_ROUTES = [
  // Add routes here where you do NOT want Suspense loading UI:
  // "/login",
  // "/sign-up",
  // "/dashboard/settings/*",
];

/**
 * Checks whether a given pathname is excluded from showing Suspense loading UI.
 */
export function isLoadingExcluded(pathname) {
  if (!pathname) return false;

  return EXCLUDED_LOADING_ROUTES.some((pattern) => {
    if (pattern.endsWith("/*")) {
      const prefix = pattern.slice(0, -2);
      return pathname === prefix || pathname.startsWith(`${prefix}/`);
    }
    return pathname === pattern;
  });
}
