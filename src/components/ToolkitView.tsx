import { ArrowRight, Layers } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { AppLink } from "@/components/AppShell";

const ACCENT_MAP = {
  blue: { bg: "var(--accent-blue-soft)", fg: "var(--accent-blue)" },
  green: { bg: "var(--accent-green-soft)", fg: "var(--accent-green)" },
  indigo: { bg: "var(--accent-indigo-soft)", fg: "var(--accent-indigo)" },
} as const;

export function ToolkitView() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <div className="mb-8">
          <div
            className="mb-2 text-[12.5px] font-semibold tracking-[0.055em] uppercase"
            style={{ color: "var(--accent-blue)" }}
          >
            Capabilities
          </div>
          <h1 className="t-section mb-2">PM Toolkit &amp; Fluency.</h1>
          <p className="t-subhead max-w-[600px]">
            Structured delivery governance paired with executive communication and hands-on technical fluency.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4.5 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const tone = ACCENT_MAP[group.accent];
            return (
              <article
                key={group.title}
                className="card-interactive-sm rounded-[26px] border p-6"
                style={{
                  backgroundColor: "var(--bg-elevated)",
                  borderColor: "var(--card-border)",
                  boxShadow: "var(--shadow-sm)",
                }}
              >
                <div
                  className="mb-4 grid h-11 w-11 place-items-center rounded-[13px]"
                  style={{ backgroundColor: tone.bg, color: tone.fg }}
                >
                  <Layers size={20} strokeWidth={2} />
                </div>
                <h2 className="t-title mb-3.5 text-[19px]">{group.title}</h2>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-[8px] px-3 py-1.5 text-[13px] font-medium"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        color: "var(--label-primary)",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <AppLink
            href="/cases"
            className="tap-press inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-[14.5px] font-medium text-white"
            style={{ backgroundColor: "var(--accent-blue)" }}
          >
            Browse Case Studies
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
            Start a Conversation
          </AppLink>
        </div>
      </div>
    </section>
  );
}
