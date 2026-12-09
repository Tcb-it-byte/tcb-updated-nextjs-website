"use client";

import { useEffect, useRef } from "react";

/** Renders faithful HTML from the Design Canvas export (links/assets already rewritten). */
export default function HtmlBody({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Ensure internal <a href="/..."> work with soft nav via click capture optional;
    // default full navigation is fine for fidelity.
  }, [html]);

  return (
    <div
      ref={ref}
      className="cb-legacy"
      style={{ fontFamily: "Montserrat, system-ui, sans-serif", color: "#2b2b2b" }}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
