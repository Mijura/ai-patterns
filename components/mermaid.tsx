"use client";

import { useEffect, useId, useState } from "react";

let initialized = false;

export function Mermaid({ chart, label }: { chart: string; label: string }) {
  const id = `mmd-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const [svg, setSvg] = useState("");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const mermaid = (await import("mermaid")).default;
      if (!initialized) {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          fontFamily: "var(--font-geist), ui-sans-serif, system-ui, sans-serif",
          themeVariables: {
            darkMode: true,
            background: "#09090b",
            fontSize: "14px",
            primaryColor: "#17171a",
            primaryTextColor: "#ededec",
            primaryBorderColor: "#3a3a42",
            secondaryColor: "#17171a",
            tertiaryColor: "#111113",
            lineColor: "#8a8a86",
            textColor: "#ededec",
            clusterBkg: "#111113",
            clusterBorder: "#2b2b30",
            edgeLabelBackground: "#09090b",
          },
          flowchart: { curve: "basis", padding: 12, nodeSpacing: 28, rankSpacing: 36 },
        });
        initialized = true;
      }
      const { svg } = await mermaid.render(id, chart);
      if (!cancelled) setSvg(svg);
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  return (
    <div
      role="img"
      aria-label={label}
      className="flex min-h-24 justify-center overflow-x-auto [&_svg]:h-auto [&_svg]:max-w-full"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
