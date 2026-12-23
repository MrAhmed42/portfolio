import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `About — ${siteConfig.name}`,
  description:
    "Ahmed Nadeem is part of the GIAIC mentor team, working on custom MCP servers, agentic AI, and full-stack web applications.",
};

const focusAreas = [
  {
    title: "Custom MCP Servers",
    body: "Designing and implementing Model Context Protocol servers that connect AI systems to real tools and data.",
  },
  {
    title: "Agentic AI",
    body: "Building reliable agent workflows and cutting-edge AI systems with practical, production-minded architecture.",
  },
  {
    title: "Full-Stack Development",
    body: "Shipping modern web applications from interface to API with clean, maintainable engineering.",
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
      <p className="font-mono text-[12px] tracking-[0.14em] text-[#6B7280] uppercase">
        About
      </p>
      <h1 className="mt-3 text-balance text-3xl font-semibold tracking-[-0.03em] text-[#111111] sm:text-4xl">
        {siteConfig.name}
      </h1>
      <p className="mt-4 font-mono text-[13px] tracking-[0.06em] text-[#6B7280] uppercase">
        {siteConfig.role}
      </p>

      <div className="mt-10 max-w-2xl space-y-5 text-base leading-8 text-[#4B5563]">
        <p>{siteConfig.bio}</p>
        <p>
          Based in {siteConfig.location}, I focus on practical engineering at the
          intersection of AI systems and modern full-stack web development.
        </p>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-3">
        {focusAreas.map((area, i) => (
          <div
            key={area.title}
            className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-6"
          >
            <span className="font-mono text-xs text-[#9CA3AF]">0{i + 1}</span>
            <h2 className="mt-3 text-base font-semibold text-[#111111]">
              {area.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#4B5563]">{area.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
