export type CaseCategory = "Release & Ops" | "Product Launch" | "Process & Agile";

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: CaseCategory;
  duration: string;
  teamSize: string;
  role: string;
  headlineMetric: string;
  headlineLabel: string;
  summary: string;
  challenge: string;
  execution: string[];
  outcomes: Array<{ metric: string; label: string }>;
  risksMitigated: Array<{ risk: string; mitigation: string }>;
  tools: string[];
  visualTheme: "gantt" | "velocity" | "pipeline" | "launch";
  palette: [string, string, string];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export interface PlaybookPhase {
  id: "Discover" | "Plan" | "Execute" | "Ship";
  title: string;
  cadence: string;
  summary: string;
  deliverables: string[];
  kpis: string[];
}

export const PROFILE = {
  name: "Arman Mukadam",
  initials: "AM",
  role: "Project Manager",
  tagline: "Turning complex delivery into predictable launches.",
  subhead:
    "Driving cross-functional Agile delivery, release governance, and stakeholder alignment.",
  location: "Thane / Mumbai, India",
  availability: "Open to Project Manager & Delivery Lead Roles",
  email: "armannmukadam@gmail.com",
  phone: "+91 98200 00000",
  linkedin: "https://linkedin.com/in/armanmukadam",
  resumeUrl: "#contact",
  heroMetrics: [
    { value: "96%", label: "On-Time Milestone Delivery" },
    { value: "18+", label: "Cross-Functional Releases Shipped" },
    { value: "38%", label: "UAT Turnaround Reduction" },
    { value: "0", label: "Critical Post-Launch Rollbacks" },
  ],
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "enterprise-uat-release-governance",
    title: "Multi-Project UAT & Release Governance",
    subtitle: "Standardizing CI/CD sign-offs across 4 parallel web & backend streams",
    category: "Release & Ops",
    duration: "6 Months",
    teamSize: "14 Members (Dev, QA, Infra, Client)",
    role: "Release & Delivery Lead",
    headlineMetric: "38% Faster",
    headlineLabel: "UAT Sign-Off Cycle",
    summary:
      "Replaced ad-hoc environment deployments with a predictable release calendar, structured go/no-go checklists, and automated stakeholder notifications.",
    challenge:
      "Multiple parallel client workstreams suffered from environment clashes, untracked configuration changes, and last-minute UAT blockers that delayed production sign-offs.",
    execution: [
      "Established a weekly release train with clear freeze windows, rollback owners, and environment ownership maps.",
      "Created standardized Pre-UAT Readiness Checklists and automated deployment status alerts for QA and business stakeholders.",
      "Introduced a shared RAID (Risks, Assumptions, Issues, Dependencies) tracker reviewed in 15-minute triage standups.",
      "Aligned DevOps, QA, and client product owners on objective exit criteria before every production promotion.",
    ],
    outcomes: [
      { metric: "-38%", label: "UAT sign-off cycle time" },
      { metric: "99.2%", label: "Planned release predictability" },
      { metric: "0", label: "Unplanned production rollbacks" },
      { metric: "4 Teams", label: "Unified under one cadence" },
    ],
    risksMitigated: [
      {
        risk: "Credential & config drift between Staging and UAT",
        mitigation: "Enforced pre-deploy environment audits and immutable secret hygiene.",
      },
      {
        risk: "Late scope additions during QA freeze",
        mitigation: "Implemented formal Change Request triage with timeline impact scoring.",
      },
    ],
    tools: ["Jira", "Jenkins", "Confluence", "RAID Log", "Slack / Telegram Ops"],
    visualTheme: "pipeline",
    palette: ["#0b2545", "#134074", "#2997ff"],
  },
  {
    id: "omnichannel-crm-webhook-rollout",
    title: "Omnichannel CRM & Webhook Integration Program",
    subtitle: "End-to-end delivery of real-time lead routing and messaging automation",
    category: "Process & Agile",
    duration: "10 Weeks",
    teamSize: "9 Members (Product, Backend, Vendor, Ops)",
    role: "Project Manager",
    headlineMetric: "2.4× Faster",
    headlineLabel: "Lead Response SLA",
    summary:
      "Coordinated internal backend engineers and third-party SaaS messaging vendors to launch real-time webhook routing with zero downtime.",
    challenge:
      "Manual lead handoffs between marketing campaigns and sales agents caused response delays and dropped customer inquiries during peak hours.",
    execution: [
      "Mapped end-to-end process flows and authored clear BRD/user stories with acceptance criteria across sales and engineering.",
      "Coordinated external vendor API dependencies, staging tunnel testing, and security sign-offs without delaying sprint milestones.",
      "Ran phased UAT with operations leads, capturing edge-case failures before full traffic cutover.",
      "Delivered concise executive weekly status reports tracking burn-up, blockers, and SLA readiness.",
    ],
    outcomes: [
      { metric: "2.4x", label: "Faster agent lead response" },
      { metric: "100%", label: "On-schedule milestone completion" },
      { metric: "-65%", label: "Manual ops triage effort" },
      { metric: "99.9%", label: "Webhook event delivery rate" },
    ],
    risksMitigated: [
      {
        risk: "External vendor API schema changes mid-sprint",
        mitigation: "Built contract-validation tests and buffered a 1-week integration hardening window.",
      },
      {
        risk: "Firewall & networking approvals blocking UAT",
        mitigation: "Escalated security review in Week 1 and provisioned temporary secure HTTPS test tunnels.",
      },
    ],
    tools: ["Jira", "Postman", "Miro", "Excel / Sheets", "Executive WSR"],
    visualTheme: "gantt",
    palette: ["#102a22", "#1b4d3e", "#30d158"],
  },
  {
    id: "consumer-mobile-booking-launch",
    title: "Consumer Mobile Booking & Payments Launch",
    subtitle: "0-to-1 product delivery for an iOS venue booking app with payment gateway",
    category: "Product Launch",
    duration: "14 Weeks",
    teamSize: "7 Members (iOS, Backend, UI/UX, QA)",
    role: "Product & Project Manager",
    headlineMetric: "14 Weeks",
    headlineLabel: "Concept to App Store Beta",
    summary:
      "Owned roadmap prioritization, sprint planning, payment gateway compliance, and beta testing for a mobile-first booking platform.",
    challenge:
      "Needed to move from a raw concept to a reliable iOS beta with real-time slot locking and compliant digital payments under a tight launch budget.",
    execution: [
      "Scoped an MVP release plan separating must-have booking flows from Phase 2 loyalty features to protect the launch date.",
      "Managed bi-weekly Agile sprints, backlog grooming, and design-to-engineering handoffs.",
      "Tracked payment gateway sandbox certification, edge-case refund flows, and Apple App Store review checklist requirements.",
      "Organized closed beta testing with real venue operators to validate slot-conflict handling and checkout speed.",
    ],
    outcomes: [
      { metric: "< 25s", label: "Average slot checkout flow" },
      { metric: "94%", label: "Beta task completion rate" },
      { metric: "100%", label: "Payment test-case pass rate" },
      { metric: "On Budget", label: "Zero scope-creep overrun" },
    ],
    risksMitigated: [
      {
        risk: "Double-booking race conditions on peak slots",
        mitigation: "Prioritized atomic slot-locking in Sprint 2 before UI polish.",
      },
      {
        risk: "App Store review rejection on payment flows",
        mitigation: "Audited physical-service payment guidelines early and prepared demo reviewer credentials.",
      },
    ],
    tools: ["Linear / Jira", "Figma", "TestFlight", "Razorpay Sandbox", "Notion"],
    visualTheme: "launch",
    palette: ["#24163b", "#3c2266", "#8e8cf8"],
  },
  {
    id: "agile-delivery-ops-transformation",
    title: "Agile Ceremony & Stakeholder Reporting Overhaul",
    subtitle: "Eliminating status-meeting fatigue with transparent KPI dashboards",
    category: "Process & Agile",
    duration: "8 Weeks",
    teamSize: "18 Members across 3 Pods",
    role: "Agile Project Manager",
    headlineMetric: "-5 hrs/wk",
    headlineLabel: "Meeting Time Saved / Lead",
    summary:
      "Redesigned sprint rituals, Definition of Ready/Done, and executive RAG reporting to give leadership instant visibility without micromanagement.",
    challenge:
      "Leadership lacked clear visibility into delivery health, resulting in frequent ad-hoc check-ins that fragmented engineering focus.",
    execution: [
      "Consolidated scattered spreadsheets into a single live sprint & milestone health dashboard with RAG (Red/Amber/Green) indicators.",
      "Defined crisp Definition of Ready (DoR) and Definition of Done (DoD) rules to reduce mid-sprint rework.",
      "Replaced redundant status calls with an async Friday Executive Digest and a focused 30-minute weekly steering sync.",
      "Facilitated blameless retrospectives tied to measurable action items tracked into the next sprint.",
    ],
    outcomes: [
      { metric: "-5 hrs", label: "Weekly meeting load per lead" },
      { metric: "+29%", label: "Sprint commitment reliability" },
      { metric: "-42%", label: "Mid-sprint requirement churn" },
      { metric: "4.9/5", label: "Stakeholder clarity score" },
    ],
    risksMitigated: [
      {
        risk: "Team resistance to new tracking overhead",
        mitigation: "Automated status rollups directly from existing ticket transitions.",
      },
      {
        risk: "Hidden blockers surfacing only at demo day",
        mitigation: "Added daily blocker aging alerts for any ticket stalled > 48 hours.",
      },
    ],
    tools: ["Jira Dashboards", "Confluence", "Power BI / Sheets", "Scrum / Kanban"],
    visualTheme: "velocity",
    palette: ["#2c1d0d", "#5c3a14", "#ff9f0a"],
  },
];

export const PLAYBOOK_PHASES: PlaybookPhase[] = [
  {
    id: "Discover",
    title: "Alignment & Scope Clarity",
    cadence: "Week 1",
    summary:
      "Translate business ambition into unambiguous scope, success metrics, constraints, and stakeholder RACI before a single sprint starts.",
    deliverables: [
      "Project Charter & Success KPIs",
      "Stakeholder RACI Matrix",
      "High-Level Scope & Out-of-Scope Boundaries",
    ],
    kpis: ["100% Sponsor Sign-Off", "Zero Ambiguous Deliverables"],
  },
  {
    id: "Plan",
    title: "Milestones, Dependencies & Risk",
    cadence: "Week 2",
    summary:
      "Break initiatives into realistic sprint increments, surface cross-team dependencies early, and build mitigation buffers into the critical path.",
    deliverables: [
      "Milestone Gantt & Critical Path",
      "Initial RAID Log & Contingency Plan",
      "Resource & Capacity Allocation Sheet",
    ],
    kpis: ["Critical Path Mapped", "Top 5 Risks Mitigated Early"],
  },
  {
    id: "Execute",
    title: "Calm Cadence & Blocker Removal",
    cadence: "Sprints 1–N",
    summary:
      "Keep teams unblocked through crisp daily triage, disciplined change control, and transparent RAG executive reporting every week.",
    deliverables: [
      "Weekly Executive Status Report (WSR)",
      "Sprint Burn-Up & Velocity Tracking",
      "Change Request Impact Assessments",
    ],
    kpis: ["Blockers Cleared < 24h", "Predictable Sprint Velocity"],
  },
  {
    id: "Ship",
    title: "Go-Live Governance & Retro",
    cadence: "Launch + Handover",
    summary:
      "Run structured Go/No-Go readiness reviews, smooth UAT sign-offs, hypercare monitoring, and blameless post-launch retrospectives.",
    deliverables: [
      "Go / No-Go Launch Checklist",
      "UAT Sign-Off & Hypercare Runbook",
      "Post-Implementation Review (PIR)",
    ],
    kpis: ["Zero Critical Rollbacks", "Documented Playbook Handover"],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "DevOps Engineer",
    organization: "RadiantX Technologies Pvt Ltd",
    period: "2025 — Present",
    location: "Remote • Singapore",
    highlights: [
      "Owned end-to-end project delivery across multiple concurrent client and internal workstreams — managing scope, sprint schedules, milestones, and release timelines from kickoff to launch.",
      "Served as the primary point of alignment between engineering, QA, product, and leadership across distributed remote teams, running daily standups, clearing blockers, and tracking cross-team dependencies.",
      "Led Go/No-Go readiness reviews, UAT sign-off governance, and structured change-request triage, cutting UAT turnaround time by 38% with zero unplanned production rollbacks.",
      "Maintained live RAID logs (Risks, Assumptions, Issues, Dependencies) and delivered concise weekly executive RAG status reports to keep stakeholders aligned on health, scope, and deadlines.",
    ],
    tags: [
      "Project Delivery",
      "Stakeholder Management",
      "Agile / Sprint Planning",
      "RAID & Risk Control",
      "UAT & Launch Governance",
    ],
  },
  {
    id: "exp-2",
    role: "DevOps Associate",
    organization: "Techstreat Web Solutions",
    period: "2022 — 2024",
    location: "Thane, India",
    highlights: [
      "Coordinated end-to-end project execution across teams of 8–14 developers, QA, and client stakeholders — tracking sprint backlogs, milestone schedules, and delivery commitments.",
      "Translated business requests into clear functional requirements, user stories, acceptance criteria, and UAT test plans to eliminate ambiguity and reduce mid-sprint rework.",
      "Managed third-party vendor timelines, client demos, feedback cycles, and post-launch retrospectives to ensure smooth handovers and on-time delivery.",
      "Streamlined weekly progress tracking and stakeholder status updates, saving 5+ hours per week in redundant status meetings while improving on-time milestone accuracy.",
    ],
    tags: [
      "Agile / Scrum",
      "Requirements & User Stories",
      "Client & Vendor Coordination",
      "Status Reporting",
      "Process Improvement",
    ],
  },
];

export const SKILL_GROUPS = [
  {
    title: "Delivery & Governance",
    accent: "blue" as const,
    items: [
      "End-to-End Project Lifecycle",
      "Agile / Scrum / Kanban",
      "Milestone & Critical Path Planning",
      "RAID & Risk Mitigation",
      "Release & UAT Governance",
      "Change Request Control",
    ],
  },
  {
    title: "Leadership & Business",
    accent: "green" as const,
    items: [
      "Executive WSR & RAG Reporting",
      "Stakeholder & RACI Alignment",
      "BRD / PRD & User Stories",
      "Vendor & Third-Party Coordination",
      "Budget & Capacity Tracking",
      "Conflict Resolution",
    ],
  },
  {
    title: "Tools & Technical Fluency",
    accent: "indigo" as const,
    items: [
      "Jira & Confluence",
      "Notion / Asana / MS Project",
      "Excel / Google Sheets Analytics",
      "CI/CD & Cloud Release Fluency",
      "API & Webhook Architecture",
      "Figma & Product Handoffs",
    ],
  },
];
