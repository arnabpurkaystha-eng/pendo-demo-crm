/** Shared by the deployment configuration and its tests. */
export const staticCrmPaths = ["/", "/contacts", "/deals", "/tasks", "/settings"] as const;

export function pagesBasePath(path = ""): string {
  const trimmed = path.replace(/^\/+|\/+$/g, "");
  return trimmed ? `/${trimmed}/` : "/";
}
