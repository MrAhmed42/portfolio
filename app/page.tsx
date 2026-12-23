import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { ArrowUpRight, GitHubIcon, MapPinIcon } from "@/components/icons";

const details = [
  { label: "Name", value: siteConfig.name },
  { label: "Focus", value: siteConfig.focus },
  { label: "Role", value: "GIAIC Mentor Team" },
  { label: "Location", value: siteConfig.location, pin: true },
];

export default function Home() {
  return (
    <section aria-label="Introduction">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1.35fr_0.65fr] lg:gap-16 lg:px-8 lg:py-28">
        <div className="max-w-3xl">
          <p className="mb-4 font-mono text-[13px] tracking-[0.08em] text-[#6B7280] uppercase">
            {siteConfig.role}
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#111111] sm:text-5xl lg:text-6xl">
            {siteConfig.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-[#4B5563] sm:text-lg sm:leading-8">
            {siteConfig.bio}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-black"
            >
              View Projects
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={siteConfig.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#D1D5DB] bg-white px-5 py-3 text-sm font-medium text-[#111111] transition-all hover:-translate-y-0.5 hover:border-[#9CA3AF] hover:bg-[#FAFAFA]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-end lg:pb-2">
          <div className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFA] p-6">
            <p className="font-mono text-[11px] tracking-[0.12em] text-[#6B7280] uppercase">
              At a glance
            </p>
            <dl className="mt-5 divide-y divide-[#EAEAEA]">
              {details.map((item) => (
                <div
                  key={item.label}
                  className="flex items-start justify-between gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <dt className="text-sm text-[#6B7280]">{item.label}</dt>
                  <dd className="flex items-center gap-1.5 text-right text-sm font-medium text-[#111111]">
                    {item.pin && <MapPinIcon className="h-3.5 w-3.5 text-[#6B7280]" />}
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
