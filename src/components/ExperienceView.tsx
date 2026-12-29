import { ArrowRight } from "lucide-react";
import { EXPERIENCE } from "@/data/portfolio";
import { AppLink } from "@/components/AppShell";

export function ExperienceView() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8">
          <div
            className="mb-2 text-[12.5px] font-semibold tracking-[0.055em] uppercase"
            style={{ color: "var(--accent-blue)" }}
          >
            Track Record
          </div>
          <h1 className="t-section mb-2">Experience.</h1>
          <p className="t-subhead max-w-[640px]">
            End-to-end project management and cross-functional delivery across distributed teams — owning scope, sprint execution, stakeholder alignment, and predictable launches.
          </p>
        </div>

        <div className="space-y-4">
          {EXPERIENCE.map((exp) => (
            <article
              key={exp.id}
              className="rounded-[26px] border p-6 sm:p-7"
              style={{
                backgroundColor: "var(--bg-elevated)",
                borderColor: "var(--card-border)",
                boxShadow: "var(--shadow-sm)",
              }}
            >
              <div className="mb-4 flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="t-title">{exp.role}</h2>
                  <div
                    className="mt-0.5 text-[14.5px] font-medium"
                    style={{ color: "var(--label-secondary)" }}
                  >
                    {exp.organization} • {exp.location}
                  </div>
                </div>
                <span
                  className="rounded-full px-3.5 py-1 tabular-nums text-[12.5px] font-semibold"
                  style={{
                    backgroundColor: "var(--bg-secondary)",
                    color: "var(--label-primary)",
                  }}
                >
                  {exp.period}
                </span>
              </div>

              <ul className="mb-4 space-y-2.5 text-[15px] leading-[1.5]">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: "var(--accent-blue)" }}
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[8px] px-2.5 py-1 text-[12px] font-medium"
                    style={{
                      backgroundColor: "var(--bg-secondary)",
                      color: "var(--label-secondary)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <AppLink
            href="/toolkit"
            className="tap-press inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14.5px] font-medium text-white"
            style={{ backgroundColor: "var(--accent-blue)" }}
          >
            Explore PM Toolkit
            <ArrowRight size={15} />
          </AppLink>
          <AppLink
            href="/contact"
            className="tap-press inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14.5px] font-medium"
            style={{
              backgroundColor: "var(--bg-input)",
              color: "var(--label-primary)",
            }}
          >
            Get in Touch
          </AppLink>
        </div>
      </div>
    </section>
  );
}
