import type { GitHubRepo, Repository } from "@/types/github";
import { siteConfig } from "@/lib/site";

const GITHUB_API = "https://api.github.com";

export const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  Go: "#00ADD8",
  Rust: "#dea584",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Ruby: "#701516",
  PHP: "#4F5D95",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#663399",
  MDX: "#fcb32c",
};

export function getLanguageColor(language: string | null): string {
  if (!language) return "#9CA3AF";
  return languageColors[language] || "#6B7280";
}

export function getGithubUsername(): string {
  return process.env.GITHUB_USERNAME || siteConfig.githubUsername;
}

function mapRepo(repo: GitHubRepo): Repository {
  return {
    id: String(repo.id),
    name: repo.name,
    description: repo.description || "No description provided.",
    language: repo.language,
    stars: repo.stargazers_count,
    topics: repo.topics || [],
    url: repo.html_url,
    updatedAt: repo.pushed_at || repo.updated_at,
  };
}

export async function fetchRepositories(): Promise<{
  repositories: Repository[];
  source: "live" | "fallback";
}> {
  const username = getGithubUsername();
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  try {
    const res = await fetch(
      `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100&type=owner`,
      { headers, next: { revalidate: 3600 } }
    );

    if (!res.ok) return { repositories: [], source: "fallback" };

    const data = (await res.json()) as GitHubRepo[];
    const repositories = data
      .filter((repo) => !repo.fork && !repo.archived && !repo.disabled)
      .map(mapRepo);

    return { repositories, source: "live" };
  } catch {
    return { repositories: [], source: "fallback" };
  }
}
