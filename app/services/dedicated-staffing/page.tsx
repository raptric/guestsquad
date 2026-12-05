import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Users,
  Briefcase,
  CheckCircle,
  ArrowRight,
  Clock,
  TrendingUp,
  Headphones,
  BarChart2,
  DollarSign,
  Settings,
  Star,
  Target,
  Globe,
  Layers,
  UserCheck,
  Building2,
  ShieldCheck,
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
  title: "Remote Hospitality Staffing | Dedicated Staff | Guest Squad",
  description:
    "Dedicated remote hospitality staff for hotels and vacation rentals. Guest Squad places its own trained professionals with your business — you direct the work, we manage everything behind them.",
  path: "/services/dedicated-staffing",
});

const PATH = "/services/dedicated-staffing";

const PAIN_POINTS = [
  {
    icon: DollarSign,
    title: "Local hiring costs more than the salary",
    description: "Recruitment fees, employment taxes, office setup and benefits add thousands before a new hire delivers any value.",
  },
  {
    icon: Clock,
    title: "Turnover disrupts your operation",
    description: "Front desk and reservations roles have high churn. Every replacement means weeks of training and inconsistent guest experience.",
  },
  {
    icon: Settings,
    title: "Remote hiring is complicated",
    description: "Finding, vetting and onboarding remote staff requires infrastructure and legal setup most properties don't have.",
  },
  {
    icon: TrendingUp,
    title: "You need people, not another outsourced service",
    description: "You want someone who follows your processes and reports to you — not a shared team you have no visibility into.",
  },
];

const BENEFITS = [
  {
    icon: DollarSign,
    title: "Lower operating costs",
    description: "Access dedicated hospitality talent without the full overhead of traditional local hiring.",
  },
  {
    icon: Users,
    title: "Build a stronger team",
    description: "Add skilled professionals who complement your existing on-site and management teams.",
  },
  {
    icon: Target,
    title: "Maintain full control",
    description: "Set your own priorities, processes, schedules and service standards — your business, your way.",
  },
  {
    icon: TrendingUp,
    title: "Scale with your business",
    description: "Start with one professional and grow your remote team as your portfolio expands.",
  },
  {
    icon: Globe,
    title: "Extend your operating hours",
    description: "Build remote teams around your business hours, time zones and seasonal requirements.",
  },
  {
    icon: Briefcase,
    title: "Focus on your core business",
    description: "Spend less time on recruitment and administration and more time growing your operation.",
  },
];

const ROLES = [
  {
    department: "Front Office",
    description: "Extend your front desk capacity and provide professional guest assistance without additional on-site headcount.",
    roles: ["Remote Front Desk Agent", "Virtual Receptionist"],
  },
  {
    department: "Reservations",
    description: "Handle booking inquiries, manage reservations and help convert more inquiries into confirmed stays.",
    roles: ["Reservations Agent", "Reservations Coordinator"],
  },
  {
    department: "Guest Experience",
    description: "Deliver consistent guest communication and personalized support throughout the guest journey.",
    roles: ["Guest Relations Officer", "Guest Support Agent"],
  },
  {
    department: "Vacation Rentals",
    description: "Keep property communications, bookings and daily coordination organized across your portfolio.",
    roles: ["STR Virtual Assistant", "Property Operations Coordinator"],
  },
  {
    department: "Revenue Operations",
    description: "Support distribution, rates, inventory and online booking channel administration.",
    roles: ["Revenue Management Assistant", "OTA Coordinator"],
  },
  {
    department: "Sales",
    description: "Give your commercial team additional capacity to manage inquiries, follow-ups and booking opportunities.",
    roles: ["Hotel Sales Coordinator", "Reservations Sales Agent"],
  },
  {
    department: "Back Office",
    description: "Reduce administrative workloads and keep daily business information organized.",
    roles: ["Administrative Assistant", "Data Entry Specialist"],
  },
  {
    department: "Finance",
    description: "Support routine financial administration, reconciliation and hospitality reporting.",
    roles: ["Hospitality Bookkeeping Assistant", "Night Audit Support"],
  },
  {
    department: "Management Support",
    description: "Build additional coordination and supervisory capacity across your remote operations.",
    roles: ["Remote Team Leader", "Operations Coordinator"],
  },
];

const GS_HANDLES = [
  "Matching you with the right professional from our in-house team",
  "Employment contracts and legal administration",
  "Payroll processing and employment compliance",
  "Remote working infrastructure and equipment",
  "Attendance and workforce management",
  "Hospitality systems training and onboarding support",
  "IT support and remote access security",
  "Staff replacement if your circumstances change",
  "Ongoing workforce administration and HR support",
  "Optional performance management support",
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Tell us what you need",
    description: "Share the role, hours, systems access and experience required. We confirm fit and cost before anything is agreed.",
  },
  {
    step: "02",
    title: "We match you with the right person",
    description: "We identify the best fit from our in-house hospitality team. You meet them, ask questions and confirm you're happy before they start.",
  },
  {
    step: "03",
    title: "We handle everything behind them",
    description: "Employment, payroll, attendance, infrastructure and HR administration — all managed by Guest Squad.",
  },
  {
    step: "04",
    title: "You manage their daily responsibilities",
    description: "Your team member follows your schedules, processes and priorities. You manage the work. We manage the employment.",
  },
];

const WHY_GS = [
  {
    icon: Headphones,
    title: "Hospitality specialists",
    description: "We understand the industry, not just staffing. Our in-house team is assessed on hospitality knowledge and guest operations — not generic office skills.",
  },
  {
    icon: UserCheck,
    title: "You meet the person first",
    description: "We match from our in-house team and you meet them before anything is confirmed. No one joins your business without your approval.",
  },
  {
    icon: ShieldCheck,
    title: "Workforce infrastructure included",
    description: "Employment, payroll, remote workspace and IT support are all managed by Guest Squad. No local setup required.",
  },
  {
    icon: Layers,
    title: "Flexible growth",
    description: "Start with one role and add more as your business grows. Scale your remote team without increasing local headcount.",
  },
  {
    icon: Building2,
    title: "Operational experience",
    description: "We understand guest services, reservations and hospitality workflows — which makes our placements faster and more accurate.",
  },
  {
    icon: Star,
    title: "We stay involved",
    description: "Guest Squad stays involved after your team member starts. We manage attendance, HR matters and find a replacement if circumstances change.",
  },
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
    description: "Extend your team with a remote OTA coordinator, revenue assistant or reservations sales agent.",
  },
];

const ARRANGEMENTS = [
  {
    name: "Part-Time",
    headline: "Flexible daily support",
    description: "Dedicated professionals for businesses requiring additional capacity without a full-time hire.",
    features: ["Agreed part-time hours", "Dedicated to your business", "Monthly staffing fee"],
    cta: "Request a Quote",
  },
  {
    name: "Full-Time",
    headline: "Your dedicated professional",
    description: "Build your team with a full-time hospitality professional working exclusively for your business.",
    features: ["Full-time dedicated allocation", "Fixed monthly fee", "Replacement arrangements included"],
    cta: "Request a Quote",
    featured: true,
  },
  {
    name: "Dedicated Teams",
    headline: "Scale entire functions",
    description: "Build a multi-person remote team across reservations, guest services and other hospitality functions.",
    features: ["Multiple professionals", "Custom team structure", "Tailored arrangements"],
    cta: "Discuss Your Needs",
  },
];

const TECH_PMS = ["Cloudbeds", "Mews", "Opera PMS", "Guesty", "Hostaway", "ResNexus", "Lodgify", "Hospitable"];
const TECH_OTA = ["Booking.com", "Airbnb", "Expedia", "SiteMinder", "Vrbo", "Agoda"];

const FAQS = [
  {
    q: "What is dedicated remote hospitality staffing?",
    a: "Dedicated remote hospitality staffing enables hotels, hotel groups and vacation rental operators to place a trained professional from the Guest Squad team into their own business. That person works exclusively for the client. Guest Squad manages employment, payroll and workforce infrastructure, while clients direct their team member's daily activities.",
  },
  {
    q: "How is dedicated staffing different from Guest Squad's managed services?",
    a: "With managed services, Guest Squad owns and operates the function — you get outcomes (calls answered, inboxes managed) but no direct control over individual staff. With dedicated staffing, you select the person, set their schedule and direct their daily responsibilities. Guest Squad handles employment, payroll and infrastructure.",
  },
  {
    q: "Can we meet the person before they start?",
    a: "Yes. We identify the right match from our in-house hospitality team and you meet them before anything is confirmed. You choose the person who joins your business.",
  },
  {
    q: "What systems can a dedicated staff member access?",
    a: "Dedicated staff members can be given access to the systems your business uses — PMS, channel manager, OTA platforms, internal tools and communication platforms — with the access and permissions you define.",
  },
  {
    q: "What are the working hours and time zones?",
    a: "Working hours are agreed as part of the placement. We can accommodate standard business hours, shift patterns, evenings, weekends and overnight coverage depending on the role and your requirements.",
  },
  {
    q: "Can I hire part-time and full-time hospitality staff?",
    a: "Yes. Guest Squad offers both part-time and full-time staffing arrangements. Part-time placements suit businesses that need additional capacity without a full-time commitment. Full-time placements are for businesses that need a dedicated professional working exclusively within their operation.",
  },
  {
    q: "How long does it take to place a dedicated team member?",
    a: "Timelines vary depending on the role, experience level and shift requirements. We discuss expected timelines during your initial consultation and keep you informed throughout the matching and onboarding process.",
  },
  {
    q: "What happens if the staff member doesn't work out?",
    a: "Guest Squad manages replacement arrangements. If a placed team member leaves or needs to be replaced, we identify another match from our team and aim to minimize disruption to your operations.",
  },
  {
    q: "Can I combine dedicated staffing with Guest Squad's managed guest services?",
    a: "Yes. A hotel can hire a dedicated reservations agent through staffing and supplement that role with Guest Squad's managed after-hours support. The two arrangements work alongside each other, giving you both a dedicated team member and operational coverage when you need it.",
  },
  {
    q: "Can a dedicated staff member represent our brand directly to guests?",
    a: "Yes. Dedicated staff members work exclusively for your business and can communicate with guests using your brand name, email addresses, greetings and service standards.",
  },
  {
    q: "Where are Guest Squad's dedicated professionals based?",
    a: "Guest Squad places hospitality professionals who work remotely. Location, language and time zone requirements are discussed during your consultation to ensure the right fit for your business.",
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
        name: "Dedicated Remote Hospitality Staffing",
        description:
          "Remote hospitality staff placed exclusively with your property. Guest Squad handles sourcing, employment and infrastructure. You direct the work.",
        path: PATH,
      }),
      breadcrumbSchema(breadcrumbs),
      faqSchema(FAQS),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <ServicePageViewTracker serviceName="dedicated-staffing" />

      {/* Breadcrumbs */}
      <div className="container pt-4">
        <Breadcrumbs items={breadcrumbs} />
      </div>

      {/* Hero */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Dedicated Hospitality Staffing
            </p>
            <h1 className="text-4xl font-medium leading-tight text-ink md:text-5xl">
              Dedicated Remote Staffing for Hospitality
            </h1>
            <p className="mt-3 text-lg font-medium text-gold-dark">
              Your team. Your processes. Our people.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Build your hospitality team with dedicated remote professionals from the Guest
              Squad team — across reservations, guest services, revenue and back-office
              operations. We handle employment, payroll and workplace infrastructure while you
              retain full control over your team&apos;s daily responsibilities.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
              >
                Build Your Remote Team
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#roles"
                className="inline-flex items-center gap-2 rounded-lg border border-line px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface"
              >
                Explore Staffing Roles
              </Link>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {[
                "Hospitality-focused talent",
                "Dedicated to your business",
                "Recruitment and HR managed",
                "Flexible shifts and time zones",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2 text-sm text-ink-soft">
                  <CheckCircle className="h-4 w-4 shrink-0 text-gold-dark" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
            <Image
              src="/team-high-five.webp"
              alt="Hospitality team collaborating remotely for Guest Squad"
              fill
              className="object-cover"
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Section>

      {/* What is it — AEO definition block */}
      <Section surface compact>
        <div className="max-w-3xl">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
            What is dedicated remote hospitality staffing?
          </p>
          <p className="text-base leading-relaxed text-ink-soft">
            Dedicated remote hospitality staffing enables hotels, hotel groups and vacation
            rental operators to place a trained professional from the Guest Squad team into
            their own business. That person works exclusively for you. Guest Squad manages
            employment, payroll and workforce infrastructure, while you direct their daily
            activities.
          </p>
        </div>
      </Section>

      {/* Pain points */}
      <Section>
        <SectionHeading
          eyebrow="Why properties choose dedicated staffing"
          title="Hiring locally costs more than the salary"
          description="Most hotels and rental operators find local hiring expensive, slow and difficult to scale. Dedicated remote staffing changes that."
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

      {/* Roles */}
      <Section surface id="roles">
        <SectionHeading
          eyebrow="Staffing roles"
          title="Dedicated Remote Talent Across Your Hospitality Operations"
          description="From front office and reservations to revenue, finance and management — we place dedicated remote professionals across the hospitality functions suitable for remote delivery."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROLES.map(({ department, description, roles }) => (
            <div key={department} className="rounded-xl border border-line bg-paper p-6">
              <h3 className="mb-1 text-sm font-semibold uppercase tracking-[0.12em] text-gold-dark">
                {department}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-ink-soft">{description}</p>
              <ul className="space-y-1.5 border-t border-line pt-4">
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

      {/* Business benefits */}
      <Section>
        <SectionHeading
          eyebrow="Business benefits"
          title="What dedicated remote staffing delivers"
          description="Beyond reducing hiring complexity, dedicated remote staffing gives your hospitality business meaningful operational and commercial advantages."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex gap-4">
              <div className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface">
                <Icon className="h-4 w-4 text-gold-dark" />
              </div>
              <div>
                <h3 className="mb-1 text-base font-semibold text-ink">{title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* What GS handles vs client controls */}
      <Section surface>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 lg:items-start">
          <div>
            <SectionHeading
              eyebrow="What Guest Squad manages"
              title="Recruitment, employment and infrastructure — handled"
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
          <div className="rounded-2xl border border-line bg-paper p-8 lg:sticky lg:top-24">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
              What you control
            </p>
            <h3 className="mb-4 text-xl font-medium text-ink">Your team, your way</h3>
            <p className="mb-6 text-sm leading-relaxed text-ink-soft">
              Dedicated staff work exclusively for your business and report directly to you. You decide:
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
      <Section>
        <SectionHeading
          eyebrow="Who this is for"
          title="Built for hospitality operators who want control"
          description="Dedicated staffing works best for properties and teams that know what they need and want a person who grows with their business."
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

      {/* How it works */}
      <Section surface>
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

      {/* Technology compatibility */}
      <Section>
        <SectionHeading
          eyebrow="Systems compatibility"
          title="Your systems. Your processes. Your team."
          description="Your dedicated hospitality professionals work within the systems your business already uses. Access and permissions are defined and controlled by you."
        />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold text-ink">Property management systems</p>
            <div className="flex flex-wrap gap-2">
              {TECH_PMS.map((name) => (
                <span key={name} className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft">
                  {name}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-4 text-sm font-semibold text-ink">Booking and distribution platforms</p>
            <div className="flex flex-wrap gap-2">
              {TECH_OTA.map((name) => (
                <span key={name} className="rounded-md border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft">
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
        <p className="mt-6 text-xs text-ink-muted">
          Candidate experience across platforms varies. System access and training requirements are confirmed during the placement process.
        </p>
      </Section>

      {/* Why Guest Squad */}
      <Section surface>
        <SectionHeading
          eyebrow="Why Guest Squad"
          title="Hospitality expertise, not just staffing"
          description="Most remote staffing providers supply general virtual assistants. Guest Squad places its own trained hospitality professionals — people who understand the industry from the inside."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_GS.map(({ icon: Icon, title, description }) => (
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

      {/* Staffing arrangements */}
      <Section>
        <SectionHeading
          eyebrow="Staffing arrangements"
          title="Flexible engagements for every operation"
          description="Whether you need part-time support or a dedicated full-time professional, we structure the arrangement to match your business."
          align="center"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {ARRANGEMENTS.map(({ name, headline, description, features, cta, featured }) => (
            <div
              key={name}
              className={`rounded-2xl border p-8 ${featured ? "border-gold bg-surface" : "border-line bg-paper"}`}
            >
              {featured && (
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  Most popular
                </p>
              )}
              <p className="mb-1 text-sm font-semibold uppercase tracking-[0.12em] text-ink-muted">{name}</p>
              <h3 className="mb-3 text-xl font-medium text-ink">{headline}</h3>
              <p className="mb-6 text-sm leading-relaxed text-ink-soft">{description}</p>
              <ul className="mb-8 space-y-2">
                {features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={SITE.calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-opacity hover:opacity-90 ${
                  featured ? "bg-gold text-ink" : "border border-line text-ink hover:bg-surface"
                }`}
              >
                {cta}
              </Link>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section surface>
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
            <div className="rounded-2xl border border-line bg-paper p-8">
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
        description="Get a dedicated remote professional placed and working within your operation — without local hiring complexity or payroll overhead."
        primaryCta="Book a Staffing Consultation"
      />
    </>
  );
}
