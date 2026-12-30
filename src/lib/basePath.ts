/**
 * Base path for project-page deploys (e.g. `/wedding-invitation`).
 * Empty string for local development and root hosting.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Prefix an absolute asset path with the configured base path. */
export function withBasePath(path: string): string {
  if (!path.startsWith("/")) {
    return path;
  }
  return `${basePath}${path}`;
}
