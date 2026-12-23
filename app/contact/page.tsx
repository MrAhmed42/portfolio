import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
import { ArrowUpRight, GitHubIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: `Contact — ${siteConfig.name}`,
  description: "Connect with Ahmed Nadeem on GitHub.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <p className="font-mono text-[12px] tracking-[0.14em] text-[#6B7280] uppercase">
        Contact
      </p>
      <h1 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-4xl">
        Get in touch.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-[#4B5563]">
        Reach out and follow my work on GitHub, where I share my projects and experiments.
      </p>

      <div className="mt-10 max-w-md rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-6">
        <a
          href={siteConfig.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 text-[15px] font-medium text-[#111111]"
        >
          <span className="inline-flex items-center gap-3">
            <GitHubIcon className="h-5 w-5" />
            github.com/MrAhmed42
          </span>
          <ArrowUpRight className="h-4 w-4 text-[#6B7280] transition-colors group-hover:text-[#111111]" />
        </a>
      </div>
    </section>
  );
}
