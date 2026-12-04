import { useState } from "react";

export function usePath(initialPath = "/"): string {
  const [path] = useState(initialPath);

  return path;
}
