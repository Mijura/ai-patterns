import { getGitHubContributions } from "@/lib/github-contributions";

const GITHUB_USERNAME = "Mijura";

export async function GET() {
  const data = await getGitHubContributions(GITHUB_USERNAME);

  if (!data) {
    return Response.json(
      { error: "Could not load GitHub contributions." },
      { status: 502 },
    );
  }

  return Response.json(data);
}
