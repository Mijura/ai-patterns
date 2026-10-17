"use client";

import { useEffect, useRef, useState } from "react";
import type { ContributionDay } from "@/lib/github-contributions";
import {
  CONTRIBUTION_WINDOW_LABEL,
  groupContributionsIntoWeeks,
} from "@/lib/github-contributions";

function formatDayLabel(date: string, count: number) {
  const formatted = new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(`${date}T12:00:00`));

  if (count === 0) {
    return `No contributions on ${formatted}`;
  }

  if (count === 1) {
    return `1 contribution on ${formatted}`;
  }

  return `${count} contributions on ${formatted}`;
}

const DAY_LABELS = [
  { row: 1, label: "Mon" },
  { row: 3, label: "Wed" },
  { row: 5, label: "Fri" },
];

export function GitHubHeatmapGrid({
  contributions,
  rangeLabel,
  profileUrl,
}: {
  contributions: ContributionDay[];
  rangeLabel: string;
  profileUrl: string;
}) {
  const weeks = groupContributionsIntoWeeks(contributions);
  const [activeDay, setActiveDay] = useState<ContributionDay | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const recentTotal = contributions.reduce((sum, day) => sum + day.count, 0);

  useEffect(() => {
    const element = scrollRef.current;
    if (!element) {
      return;
    }

    const scrollToLatestWeek = () => {
      element.scrollLeft = element.scrollWidth;
    };

    scrollToLatestWeek();
    requestAnimationFrame(scrollToLatestWeek);
  }, [contributions]);

  return (
    <div className="mt-8">
      <div
        className="heatmap-panel"
        role="group"
        aria-label={`GitHub contributions from ${rangeLabel}`}
      >
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
          {rangeLabel}
        </p>

        <div className="mt-3 flex gap-2">
          <div
            className="grid shrink-0 grid-rows-7 gap-[4px] py-[1px] font-mono text-[9px] leading-none text-muted"
            aria-hidden="true"
          >
            {Array.from({ length: 7 }, (_, row) => {
              const label = DAY_LABELS.find((item) => item.row === row)?.label;
              return (
                <span
                  key={row}
                  className="flex h-[13px] items-center justify-end pr-1"
                >
                  {label ?? ""}
                </span>
              );
            })}
          </div>

          <div
            ref={scrollRef}
            className="flex min-w-0 gap-[4px] overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {weeks.map((week, weekIndex) => (
              <div
                key={`week-${weekIndex}`}
                className="flex shrink-0 flex-col gap-[4px]"
              >
                {week.map((day, dayIndex) =>
                  day ? (
                    <button
                      key={day.date}
                      type="button"
                      className={`heatmap-cell heatmap-cell-${day.level}`}
                      aria-label={formatDayLabel(day.date, day.count)}
                      onMouseEnter={() => setActiveDay(day)}
                      onFocus={() => setActiveDay(day)}
                      onMouseLeave={() => setActiveDay(null)}
                      onBlur={() => setActiveDay(null)}
                    />
                  ) : (
                    <span
                      key={`empty-${weekIndex}-${dayIndex}`}
                      className="heatmap-cell heatmap-cell-empty"
                      aria-hidden="true"
                    />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-4">
          <div
            className="flex items-center gap-1 font-mono text-[9px] text-muted"
            aria-hidden="true"
          >
            <span>Less</span>
            {[0, 1, 2, 3, 4].map((level) => (
              <span
                key={level}
                className={`heatmap-cell heatmap-cell-${level}`}
              />
            ))}
            <span>More</span>
          </div>
        </div>

        <a
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 block font-mono text-[10px] tracking-wide text-muted transition hover:text-ink"
        >
          {activeDay
            ? formatDayLabel(activeDay.date, activeDay.count)
            : `${recentTotal.toLocaleString()} contributions · ${CONTRIBUTION_WINDOW_LABEL.toLowerCase()}`}
        </a>
      </div>
    </div>
  );
}
