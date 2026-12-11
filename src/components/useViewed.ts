import { useCallback, useEffect, useState } from "react";

const KEY = "avatar-story-viewed";

export function useViewed() {
  const [viewed, setViewed] = useState<Set<string>>(new Set());
  useEffect(() => {
    try {
      setViewed(new Set(JSON.parse(localStorage.getItem(KEY) ?? "[]") as string[]));
    } catch {
      /* ignore */
    }
  }, []);
  const markViewed = useCallback((id: string) => {
    setViewed((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev).add(id);
      localStorage.setItem(KEY, JSON.stringify([...next]));
      return next;
    });
  }, []);
  return { viewed, markViewed };
}
