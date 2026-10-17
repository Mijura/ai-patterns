export type ContributionDay = {
  date: string;
  count: number;
  level: number;
};

export const CONTRIBUTION_WINDOW_MONTHS = 3;

export const CONTRIBUTION_WINDOW_LABEL = "Last 3 months";

export type GitHubContributions = {
  contributions: ContributionDay[];
  totalLastYear: number;
};

function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function getGitHubContributions(
  username: string,
): Promise<GitHubContributions | null> {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { next: { revalidate: 21_600 } },
    );

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as {
      contributions?: ContributionDay[];
      total?: { lastYear?: number };
    };

    if (!data.contributions?.length) {
      return null;
    }

    return {
      contributions: data.contributions,
      totalLastYear: data.total?.lastYear ?? 0,
    };
  } catch {
    return null;
  }
}

export function getRecentContributions(contributions: ContributionDay[]) {
  const end = new Date();
  end.setHours(12, 0, 0, 0);
  const start = new Date(end);
  start.setMonth(start.getMonth() - CONTRIBUTION_WINDOW_MONTHS);

  const byDate = new Map(contributions.map((day) => [day.date, day]));
  const window: ContributionDay[] = [];

  for (const cursor = new Date(start); cursor <= end; cursor.setDate(cursor.getDate() + 1)) {
    const date = toDateKey(cursor);
    window.push(
      byDate.get(date) ?? {
        date,
        count: 0,
        level: 0,
      },
    );
  }

  return window;
}

export function groupContributionsIntoWeeks(
  contributions: ContributionDay[],
): (ContributionDay | null)[][] {
  const firstDay = new Date(`${contributions[0].date}T12:00:00`);
  const leadingEmpty = firstDay.getDay();
  const weeks: (ContributionDay | null)[][] = [];
  let week: (ContributionDay | null)[] = Array.from(
    { length: leadingEmpty },
    (): ContributionDay | null => null,
  );

  for (const day of contributions) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }

  if (week.length > 0) {
    while (week.length < 7) {
      week.push(null);
    }
    weeks.push(week);
  }

  return weeks;
}
