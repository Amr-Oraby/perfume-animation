"use client";

import { useEffect } from "react";

const TYPEKIT_HREF = "https://use.typekit.net/yey3ruw.css";

export function TypekitLoader() {
  useEffect(() => {
    const existing = document.querySelector<HTMLLinkElement>(
      `link[rel="stylesheet"][href="${TYPEKIT_HREF}"]`
    );
    if (existing) return;

    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = TYPEKIT_HREF;
    document.head.appendChild(link);
  }, []);

  return null;
}
