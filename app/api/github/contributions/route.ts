import { githubUsernames } from "@/lib/authors";
import { getGitHubContributions } from "@/lib/github-contributions";

export async function GET(request: Request) {
  const requested = new URL(request.url).searchParams.get("user") ?? "Mijura";
  // Only serve the co-founders' activity, not arbitrary GitHub users.
  if (!githubUsernames.includes(requested)) {
    return Response.json({ error: "Unknown user." }, { status: 404 });
  }

  const data = await getGitHubContributions(requested);

  if (!data) {
    return Response.json(
      { error: "Could not load GitHub contributions." },
      { status: 502 },
    );
  }

  return Response.json(data);
}
