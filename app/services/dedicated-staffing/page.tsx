import type { Metadata } from "next";
import Link from "next/link";
import {
  Users,
  Briefcase,
  CheckCircle,
  ArrowRight,
  Clock,
  Shield,
  TrendingUp,
  Headphones,
  BarChart2,
  FileText,
  DollarSign,
  Settings,
  Star,
} from "lucide-react";
import { Section, SectionHeading } from "@/components/site/section";
import { CtaSection } from "@/components/site/cta-section";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/site/json-ld";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { ServicePageViewTracker } from "@/components/site/service-page-view-tracker";
import { buildMetadata, serviceSchema, breadcrumbSchema, faqSchema } from "@/lib/seo";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Dedicated Hospitality Staffing | Remote Hotel Teams | Guest Squad",
  description:
    "Build your own remote hospitality team. Guest Squad sources, employs and manages the infrastructure — you direct the work. No local hiring, no HR overhead.",
  path: "/services/dedicated-staffing",
});

const PATH = "/services/dedicated-staffing";

const PAIN_POINTS = [
  {
    icon: DollarSign,
    title: "Hiring locally is expensive",
    description: "Recruitment fees, employment taxes, office setup and benefits add thousands before a new hire delivers any value.",
  },
  {
    icon: Clock,
    title: "Turnover disrupts operations",
    description: "Front desk and reservations roles have high churn. Every replacement means weeks of training and inconsistent guest experience.",
  },
  {
    icon: Settings,
    title: "Remote hiring is complicated",
    description: "Finding, vetting and onboarding remote staff in a different country requires infrastructure most properties don't have.",
  },
  {
    icon: TrendingUp,
    title: "You need people, not another outsourced service",
    description: "You want someone who follows your processes and reports to you — not a shared call centre team you have no visibility into.",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Tell us what you need",
    description: "Share the role, hours, systems access and experience you require. We confirm fit, timeline and cost before anything is agreed.",
  },
  {
    step: "02",
    title: "We source and place your person",
    description: "Guest Squad recruits, screens and interviews hospitality-qualified candidates. You meet shortlisted candidates and make the final selection.",
  },
  {
    step: "03",
    title: "We handle everything behind them",
    description: "Employment, payroll, attendance, infrastructure, IT and ongoing HR administration — all managed by Guest Squad.",
  },
  {
    step: "04",
    title: "You run them day to day",
    description: "Your new team member follows your schedules, processes and priorities. You manage the work. We manage the employment.",
  },
];

const ROLES = [
  {
    department: "Front Office",
    roles: ["Remote Front Desk Agent", "Virtual Receptionist"],
  },
  {
    department: "Reservations",
    roles: ["Reservations Agent", "Reservations Coordinator"],
  },
  {
    department: "Guest Experience",
    roles: ["Guest Relations Officer", "Guest Support Agent"],
  },
  {
    department: "Vacation Rentals",
    roles: ["STR Virtual Assistant", "Property Operations Coordinator"],
  },
  {
    department: "Revenue Operations",
    roles: ["Revenue Management Assistant", "OTA Coordinator"],
  },
  {
    department: "Sales",
    roles: ["Hotel Sales Coordinator", "Reservations Sales Agent"],
  },
  {
    department: "Back Office",
    roles: ["Administrative Assistant", "Data Entry Specialist"],
  },
  {
    department: "Finance",
    roles: ["Hospitality Bookkeeping Assistant", "Night Audit Support"],
  },
  {
    department: "Management",
    roles: ["Remote Team Leader", "Operations Coordinator"],
  },
];

const GS_HANDLES = [
  "Candidate sourcing and hospitality-specific recruitment",
  "Shortlisting, interviews and candidate selection support",
  "Employment contracts and legal administration",
  "Payroll processing and employment compliance",
  "Remote working infrastructure and equipment",
  "Attendance and workforce management",
  "Initial hospitality systems training",
  "IT support and remote access security",
  "Staff replacement if needed",
  "Optional performance management support",
];

const WHO_ITS_FOR = [
  {
    icon: Headphones,
    title: "Independent and boutique hotels",
    description: "Add a dedicated reservations agent, front desk support or guest communications specialist without local hiring overhead.",
  },
  {
    icon: BarChart2,
    title: "Hotel groups and portfolios",
    description: "Build a remote team across reservations, revenue and operations to support multi-property management.",
  },
  {
    icon: Star,
    title: "Vacation rental operators",
    description: "Place a dedicated STR virtual assistant or property operations coordinator who works exclusively for your portfolio.",
  },
  {
    icon: Briefcase,
    title: "Revenue and sales teams",
    description: "Extend your team with a remote OTA coordinator, revenue assistant or reservations sales agent at a fraction of the local cost.",
  },
];

const FAQS = [
  {
    q: "How is dedicated staffing different from Guest Squad's managed services?",
    a: "With managed services, Guest Squad owns and operates the function — you get outcomes (calls answered, inboxes managed) but no direct control over individual staff. With dedicated staffing, you select the person, set their schedule and direct their daily work. Guest Squad handles employment, payroll and infrastructure.",
  },
  {
    q: "Who is the employer of record?",
    a: "Guest Squad acts as the employer of record. We handle all employment contracts, payroll, compliance and HR administration. The staff member works exclusively for your property under your operational direction.",
  },
  {
    q: "Can we interview candidates before making a decision?",
    a: "Yes. We present a shortlist of screened, hospitality-qualified candidates and you conduct your own interviews before making a selection. You choose the person who joins your team.",
  },
  {
    q: "What systems can a dedicated staff member access?",
    a: "Dedicated staff members can be given access to any system you choose — PMS, channel manager, OTA platforms, internal tools, communication platforms. You control what access they have and when.",
  },
  {
    q: "What are the working hours and time zones?",
    a: "Working hours are agreed as part of the placement. We can accommodate standard business hours, shift patterns, evenings, weekends and overnight coverage depending on the role and your requirements.",
  },
  {
    q: "What happens if the staff member doesn't work out?",
    a: "Guest Squad manages replacement arrangements. If a placed staff member leaves or needs to be replaced, we begin a new recruitment process and aim to minimize disruption to your operations.",
  },
  {
    q: "Is there a minimum contract period?",
    a: "Minimum commitment periods vary by role and arrangement. We discuss this during your initial consultation and structure the engagement to suit your needs.",
  },
  {
    q: "Can a dedicated staff member represent our brand directly to guests?",
    a: "Yes. Dedicated staff members work exclusively for your property and can communicate with guests using your brand name, email addresses, greetings and service standards.",
  },
  {
    q: "Do you provide hospitality training?",
    a: "Guest Squad provides initial hospitality systems training as part of placement. For property-specific training — your SOPs, brand standards, local knowledge — your team leads that onboarding, with the staff member working to your direction from day one.",
  },
  {
    q: "How is pricing structured?",
    a: "Pricing is based on the role, experience level, hours and shift requirements. Speak with our team for a quote tailored to your specific needs.",
  },
];

export default function DedicatedStaffingPage() {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Dedicated Staffing", path: PATH },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      serviceSchema({
        name: "Dedicated Hospitality Staffing",
        description:
          "Remote hospitality staff placed exclusively with your property. Guest Squad handles sourcing, employment and infrastructure. You direct the work.",
        url: `${SITE.url}${PATH}`,
        provider: SITE.name,
      }),
      breadcrumbSchema(breadcrumbs),
      faqSchema(FAQS),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <ServicePageViewTracker path={PATH} />

      {/* Breadcrumbs */}
      <div className="container pt-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Hero */}
      <Section>
        <div className="max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            Dedicated Hospitality Staffing
          </p>
          <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl lg:text-6xl">
            Your team. Your processes.{" "}
            <span className="text-gold-dark">Our people and infrastructure.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Build a remote hospitality team without the recruitment, payroll administration and
            local employment complexity. Guest Squad sources and employs the staff — you run
            them day to day, your way.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={SITE.calendlyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
            >
              Discuss Your Staffing Needs
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#roles"
              className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface"
            >
              See All Roles
            </Link>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {["Hospitality-specialist recruitment", "Employment and payroll managed", "Exclusive to your property", "All hours and time zones"].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-ink-soft">
                <CheckCircle className="h-4 w-4 shrink-0 text-gold-dark" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* Pain points */}
      <Section surface>
        <SectionHeading
          eyebrow="Why properties choose dedicated staffing"
          title="Hiring locally costs more than the salary"
          description="Most hotels and rental operators can't justify a full local hire for every role they need filled. Dedicated remote staffing changes that calculation."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PAIN_POINTS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border border-line bg-paper p-6">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface">
                <Icon className="h-5 w-5 text-gold-dark" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-ink">{title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeading
          eyebrow="How it works"
          title="From role brief to your new team member"
          description="A straightforward placement process with no surprises. You choose the person. We handle everything else."
        />
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map(({ step, title, description }) => (
            <div key={step}>
              <p className="mb-3 text-3xl font-light text-gold-dark opacity-60">{step}</p>
              <h3 className="mb-2 text-base font-semibold text-ink">{title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Roles */}
      <Section surface id="roles">
        <SectionHeading
          eyebrow="Staffing roles"
          title="Every hospitality function, covered remotely"
          description="From front office and reservations to revenue, finance and management — we place dedicated remote professionals across the full hospitality operation."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map(({ department, roles }) => (
            <div key={department} className="rounded-xl border border-line bg-paper p-6">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-gold-dark">
                {department}
              </h3>
              <ul className="space-y-1.5">
                {roles.map((role) => (
                  <li key={role} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark opacity-60" />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      {/* What GS handles vs client controls */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-start">
          <div>
            <SectionHeading
              eyebrow="What Guest Squad manages"
              title="Employment, payroll and infrastructure — handled"
              description="Everything that makes remote employment complex is managed by Guest Squad. You get the person, without the administrative burden."
            />
            <ul className="mt-8 space-y-3">
              {GS_HANDLES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                  <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-surface p-8 lg:sticky lg:top-24">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              What you control
            </p>
            <h3 className="mb-4 text-xl font-medium text-ink">
              Your team, your way
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-ink-soft">
              Dedicated staff work exclusively for your property and report directly to you. You decide:
            </p>
            <ul className="space-y-3">
              {[
                "Daily tasks, priorities and workflows",
                "Shift schedules and working hours",
                "Systems access and permissions",
                "Service standards and guest communications",
                "Performance expectations and feedback",
                "Brand voice, greetings and email identity",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink-soft">
                  <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Who it's for */}
      <Section surface>
        <SectionHeading
          eyebrow="Who this is for"
          title="Built for hospitality operators who want control"
          description="Dedicated staffing works best for properties and teams that know exactly what they need and want a person who grows with their business."
          align="center"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHO_ITS_FOR.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border border-line bg-paper p-6 text-center">
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface">
                <Icon className="h-5 w-5 text-gold-dark" />
              </div>
              <h3 className="mb-2 text-base font-semibold text-ink">{title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Frequently asked questions"
              title="How dedicated staffing works"
            />
            <div className="mt-8">
              <FaqAccordion items={FAQS} defaultOpenCount={1} />
            </div>
          </div>
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-line bg-surface p-8">
              <h3 className="mb-3 text-lg font-medium text-ink">
                Ready to build your remote team?
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-ink-soft">
                Tell us the role you need and we&apos;ll confirm whether we can place the right
                person — with no commitment required.
              </p>
              <Link
                href={SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Book a Staffing Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="mt-4 text-center text-xs text-ink-muted">
                30-minute call · No obligation
              </p>
            </div>
          </div>
        </div>
      </Section>

      <CtaSection
        title="Your next hire doesn't have to be a local hire"
        description="Get a dedicated remote professional placed and working within your operation — without recruitment fees, payroll complexity or local employment overhead."
        primaryCta="Book a Staffing Consultation"
      />
    </>
  );
}
