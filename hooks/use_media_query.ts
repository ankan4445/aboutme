"use client";

import { useEffect, useState } from "react";

export function use_media_query(query: string): boolean {
  const [matches, set_matches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    set_matches(media.matches);

    const on_change = (event: MediaQueryListEvent) =>
      set_matches(event.matches);

    media.addEventListener("change", on_change);
    return () => media.removeEventListener("change", on_change);
  }, [query]);

  return matches;
}
