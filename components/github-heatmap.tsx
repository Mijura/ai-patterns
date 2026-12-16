"use client";

import { useEffect, useState } from "react";
import { GitHubHeatmapGrid } from "@/components/github-heatmap-grid";
import type { GitHubContributions } from "@/lib/github-contributions";
import {
  CONTRIBUTION_WINDOW_LABEL,
  getRecentContributions,
} from "@/lib/github-contributions";

export function GitHubHeatmap({ username }: { username: string }) {
  const [data, setData] = useState<GitHubContributions | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch(
          `/api/github/contributions?user=${encodeURIComponent(username)}`,
        );
        const payload = (await response.json()) as GitHubContributions & {
          error?: string;
        };

        if (!response.ok || !payload.contributions?.length) {
          throw new Error(payload.error ?? "Failed to load contributions");
        }

        if (!cancelled) {
          setData(payload);
          setStatus("ready");
        }
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      }
    }

    void load();

    return () => {
      cancelled = true;
    };
  }, [username]);

  if (status === "loading") {
    return <GitHubHeatmapSkeleton />;
  }

  if (status === "error" || !data) {
    return null;
  }

  const recent = getRecentContributions(data.contributions);

  if (recent.length === 0) {
    return null;
  }

  return (
    <GitHubHeatmapGrid
      contributions={recent}
      rangeLabel={CONTRIBUTION_WINDOW_LABEL}
      profileUrl={`https://github.com/${username}`}
    />
  );
}

export function GitHubHeatmapSkeleton() {
  return (
    <div className="mt-8" aria-hidden="true">
      <div>
        <div className="h-3 w-24 animate-pulse rounded bg-line/40" />
        <div className="mt-3 flex gap-2">
          <div className="flex flex-col gap-[4px] py-px">
            {Array.from({ length: 7 }, (_, index) => (
              <span
                key={index}
                className="h-[11px] w-6 animate-pulse rounded bg-line/30"
              />
            ))}
          </div>
          <div className="flex gap-[4px]">
            {Array.from({ length: 14 }, (_, weekIndex) => (
              <div key={weekIndex} className="flex flex-col gap-[4px]">
                {Array.from({ length: 7 }, (_, dayIndex) => (
                  <span
                    key={dayIndex}
                    className="heatmap-cell animate-pulse bg-line/40"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
