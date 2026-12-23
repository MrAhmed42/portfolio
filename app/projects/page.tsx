import type { Metadata } from "next";
import { fetchRepositories } from "@/lib/github";
import { siteConfig } from "@/lib/site";
import { RepoCard } from "@/components/repo-card";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: `Projects — ${siteConfig.name}`,
  description: "Public GitHub repositories of Ahmed Nadeem.",
};

export default async function ProjectsPage() {
  const { repositories, source } = await fetchRepositories();

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <p className="font-mono text-[12px] tracking-[0.14em] text-[#6B7280] uppercase">
        Projects
      </p>
      <h1 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-4xl">
        Public repositories.
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-[#4B5563]">
        Open-source work and experiments by Ahmed Nadeem, synced from GitHub.
      </p>

      {source === "live" && repositories.length > 0 ? (
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {repositories.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-8">
          <p className="text-base font-medium text-[#111111]">
            Repositories couldn&apos;t be loaded right now.
          </p>
          <p className="mt-2 text-sm leading-6 text-[#4B5563]">
            Browse all public repositories directly on GitHub.
          </p>
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex text-sm font-medium text-[#111111] underline decoration-[#D1D5DB] underline-offset-4 hover:decoration-[#111111]"
          >
            github.com/MrAhmed42
          </a>
        </div>
      )}
    </section>
  );
}
