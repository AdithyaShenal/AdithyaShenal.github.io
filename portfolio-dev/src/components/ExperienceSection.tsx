import { Briefcase } from "lucide-react";
import SectionHeading from "./SectionHeading";

const company = "Codimite";

// Newest first. Dates assume 2026.
const summary =
  "Working in a production microservices architecture on GCP and Kubernetes for a live SaaS product, across Next.js, Go, Django and Node.js.";

const highlights = [
      "Led a full re-architecture of user onboarding, replacing a server-rendered Django flow with a Next.js frontend, a Go authentication gateway and a Django API, moving to client-side routing and a dedicated auth service.",
      "Eliminated recurring production failures in an internal authentication microservice with Redis-based failure caching for refresh-token lookups. The service had failed 2-3 times daily under heavy load; it now has zero failures.",
      "Built an employee web activity monitoring feature (Chrome extension, microservice, controller, dashboard) that tracks page-level browsing across 1,000+ employees for an enterprise client.",
      "Delivered IP-based work-location detection that classifies employees as office-based or remote, across a Django backend, a Node.js scheduler and a Keycloak-secured microservice.",
      "Migrated a 100+ page production app from Next.js 14 / React 18 to Next.js 16 / React 19, resolving breaking changes across the codebase.",
      "Built an internal Claude Code-based tooling system that lets non-technical data scientists self-serve client reports, with 8+ modular sub-skills and Figma-to-code design token extraction.",
];

const roles: {
  title: string;
  period: string;
  type: string;
  isCurrent: boolean;
  points: string[];
}[] = [
  {
    title: "Associate Software Engineer",
    period: "Sep 1, 2026 – Present",
    type: "Full-time",
    isCurrent: true,
    points: [],
  },
  {
    title: "Intern Software Engineer",
    period: "Mar 19, 2026 – Aug 31, 2026",
    type: "Internship",
    isCurrent: false,
    points: [],
  },
];

const ExperienceSection = () => {
  return (
    <section className="bg-base-200 py-16 px-4" id="experience">
      <div className="mx-auto w-full max-w-3xl">
        <SectionHeading
          preHeading="Career"
          heading_1="Work"
          heading_2="Experience"
          subTitle="Where I've worked and how my role has grown"
        />

        <div className="bg-base-200/60 border border-base-content/10 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="size-10 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center">
              <Briefcase className="size-5 text-blue-500" />
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight">{company}</h3>
              <p className="text-xs text-base-content/60">
                Intern → Associate Software Engineer
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed mb-6">{summary}</p>

          <ol className="relative border-l border-base-content/15 ml-5 flex flex-col gap-6">
            {roles.map((r) => (
              <li key={r.title} className="pl-6 relative">
                <span
                  className={`absolute -left-[7px] top-1.5 size-3 rounded-full ring-2 ring-base-200 ${
                    r.isCurrent ? "bg-blue-500" : "bg-blue-400/60"
                  }`}
                />
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="text-base font-bold tracking-tight">
                    {r.title}
                  </h4>
                  <span className="bg-blue-500/15 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full inline-flex items-center gap-1.5">
                    {r.isCurrent && (
                      <span className="size-1.5 rounded-full bg-blue-400 motion-safe:animate-pulse" />
                    )}
                    {r.type}
                  </span>
                </div>
                <p className="text-sm text-base-content/70 mt-1">{r.period}</p>
                {r.points.length > 0 && (
                  <ul className="list-disc ml-5 mt-2 text-sm leading-relaxed">
                    {r.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>

          <h4 className="text-xs uppercase tracking-widest text-base-content/60 font-semibold mt-8 mb-3">
            Key contributions across both roles
          </h4>
          <ul className="list-disc ml-5 text-sm leading-relaxed flex flex-col gap-2">
            {highlights.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
