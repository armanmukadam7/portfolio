import { ArrowUpRight, Briefcase, Compass, Layers, UserCheck } from "lucide-react";
import { AppLink } from "@/components/AppShell";
import { HeroSection } from "@/components/HeroSection";

const EXPLORE_CARDS = [
  {
    href: "/cases",
    eyebrow: "Selected Work",
    title: "Case Studies",
    description:
      "Multi-project release governance, CRM automation, mobile launch & Agile overhaul.",
    Icon: Briefcase,
    toneBg: "var(--accent-blue-soft)",
    toneFg: "var(--accent-blue)",
  },
  {
    href: "/playbook",
    eyebrow: "Delivery System",
    title: "Playbook",
    description:
      "How I run projects from Discover and Plan through Execute and Go-Live.",
    Icon: Compass,
    toneBg: "var(--accent-green-soft)",
    toneFg: "var(--accent-green)",
  },
  {
    href: "/experience",
    eyebrow: "Track Record",
    title: "Experience",
    description:
      "Roles, measurable delivery outcomes, and cross-functional team leadership.",
    Icon: UserCheck,
    toneBg: "var(--accent-indigo-soft)",
    toneFg: "var(--accent-indigo)",
  },
  {
    href: "/toolkit",
    eyebrow: "Capabilities",
    title: "PM Toolkit",
    description:
      "Governance frameworks, executive reporting, and hands-on technical fluency.",
    Icon: Layers,
    toneBg: "var(--accent-orange-soft)",
    toneFg: "var(--accent-orange)",
  },
] as const;

export function OverviewView() {
  return (
    <>
      <HeroSection />

      {/* Explore Dedicated Pages Bento */}
      <section className="cv-section py-8 sm:py-12">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div className="mb-6">
            <div
              className="mb-1.5 text-[12.5px] font-semibold tracking-[0.055em] uppercase"
              style={{ color: "var(--accent-blue)" }}
            >
              Explore
            </div>
            <h2 className="t-section">Everything in its own space.</h2>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {EXPLORE_CARDS.map(
              ({ href, eyebrow, title, description, Icon, toneBg, toneFg }) => (
                <AppLink
                  key={href}
                  href={href}
                  className="card-interactive-sm group flex flex-col justify-between rounded-[26px] border p-6"
                  style={{
                    backgroundColor: "var(--bg-elevated)",
                    borderColor: "var(--card-border)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div
                      className="grid h-11 w-11 place-items-center rounded-[13px]"
                      style={{ backgroundColor: toneBg, color: toneFg }}
                    >
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <span
                      className="grid h-8 w-8 place-items-center rounded-full transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{
                        backgroundColor: "var(--bg-secondary)",
                        color: "var(--label-secondary)",
                      }}
                    >
                      <ArrowUpRight size={16} strokeWidth={2.2} />
                    </span>
                  </div>

                  <div>
                    <div
                      className="mb-1 text-[11.5px] font-semibold tracking-[0.05em] uppercase"
                      style={{ color: "var(--label-secondary)" }}
                    >
                      {eyebrow}
                    </div>
                    <h3 className="t-title mb-1.5">{title}</h3>
                    <p
                      className="text-[14.5px] leading-[1.48]"
                      style={{ color: "var(--label-secondary)" }}
                    >
                      {description}
                    </p>
                  </div>
                </AppLink>
              )
            )}
          </div>
        </div>
      </section>

      {/* Final CTA Banner */}
      <section className="cv-section py-10 sm:py-14">
        <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <div
            className="surface-dark overflow-hidden rounded-[34px] border p-8 text-center text-white sm:p-14"
            style={{
              borderColor: "rgba(255,255,255,0.1)",
              boxShadow: "var(--shadow-lg)",
            }}
          >
            <div className="mb-3 text-[12.5px] font-semibold tracking-[0.06em] text-[#2997ff] uppercase">
              Ready for Your Next Initiative
            </div>
            <h2 className="t-section mx-auto mb-3 max-w-[680px]">
              Looking for a PM who delivers without the noise?
            </h2>
            <p className="mx-auto mb-7 max-w-[560px] text-[16px] text-white/70">
              Available for Project Manager, Technical PM, and Delivery Lead roles in Mumbai / Thane or remote.
            </p>
            <AppLink
              href="/contact"
              className="tap-press inline-block rounded-full bg-white px-8 py-3.5 text-[15.5px] font-semibold text-[#1d1d1f] shadow-[0_12px_30px_rgba(255,255,255,0.16)]"
            >
              Start a Conversation
            </AppLink>
          </div>
        </div>
      </section>
    </>
  );
}
