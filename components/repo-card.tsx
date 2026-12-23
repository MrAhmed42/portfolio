import type { Repository } from "@/types/github";
import { getLanguageColor } from "@/lib/github";
import { ArrowUpRight, StarIcon } from "@/components/icons";

export function RepoCard({ repo }: { repo: Repository }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D1D5DB] hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="truncate text-[17px] font-semibold tracking-tight text-[#111111]">
          {repo.name}
        </h2>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#9CA3AF] transition-colors group-hover:text-[#111111]" />
      </div>
      <p className="mt-3 text-sm leading-6 text-[#4B5563] line-clamp-3">
        {repo.description}
      </p>
      <div className="mt-auto flex items-center gap-4 pt-6 text-xs text-[#6B7280]">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="h-2.5 w-2.5 rounded-full ring-1 ring-black/5"
            style={{ backgroundColor: getLanguageColor(repo.language) }}
            aria-hidden="true"
          />
          {repo.language || "—"}
        </span>
        <span className="inline-flex items-center gap-1" aria-label={`${repo.stars} stars`}>
          <StarIcon className="h-3.5 w-3.5" />
          {repo.stars}
        </span>
      </div>
    </a>
  );
}
