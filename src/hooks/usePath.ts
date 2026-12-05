export function usePath(initialPath = "/"): string {
  const path = initialPath.length > 1 && initialPath.endsWith("/")
  ? initialPath.slice(0, -1)
  : initialPath;
  return path;
}
