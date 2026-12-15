import type { Metadata } from "next";
import { LandingNav } from "@/components/landing/landing-nav";
import { LandingHero } from "@/components/landing/hero";
import { StickyCta } from "@/components/landing/sticky-cta";
import { RoiCalculator } from "@/components/landing/roi-calculator";
import { HubspotForm } from "@/components/landing/hubspot-form";
import { HeyGenVideo } from "@/components/landing/heygen-video";
import { SectionHeading } from "@/components/sections/section";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { FAQ } from "@/components/sections/faq";
import { Reveal } from "@/components/motion/reveal";
import { IconBadge } from "@/components/icon-badge";
import { JsonLd, serviceSchema, breadcrumbSchema } from "@/components/seo/json-ld";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Clock, Zap, Brain, Check } from "@/components/workspace-symbols";

const URL = "/youraiemployee";

export const metadata: Metadata = {
  title: { absolute: "Hire Your AI Employees | XoomAI" },
  description:
    "We build, connect and run AI employees across your sales, admin and finance, inside Microsoft 365, HubSpot and Xero. Book a free AI Strategy Session with XoomAI.",
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    url: URL,
    title: "Hire Your AI Employees | XoomAI",
    description:
      "Done-for-you AI employees across sales, admin and finance, live in weeks. Book a free AI Strategy Session.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hire Your AI Employees | XoomAI",
    description: "Done-for-you AI employees across sales, admin and finance, live in weeks.",
  },
};

const benefits = [
  { icon: Clock, title: "Work keeps moving", body: "Configured workflows can handle routine enquiries and administration beyond office hours, with exceptions escalated to your team." },
  { icon: Zap, title: "Setup and management included", body: "XoomAI configures your roles, connects your systems, monitors performance and improves the workflows with you." },
  { icon: Brain, title: "Your team stays in control", body: "Agree what each AI employee can access and which messages, documents or changes need human approval before action." },
];

const steps = [
  { icon: "Search" as const, title: "Discover", body: "We map your workflows in a free strategy session and find the highest-impact work to automate first." },
  { icon: "Rocket" as const, title: "Deploy", body: "We configure and connect your AI employees to your inbox, CRM and tools, fully managed by XoomAI." },
  { icon: "Workflow" as const, title: "Automate", body: "They start handling real work: enquiries, follow-ups, documents, data entry and reporting." },
  { icon: "TrendingUp" as const, title: "Scale", body: "Add more skills and departments as you grow, until you have an entire AI workforce." },
];

const capabilities = [
  { icon: "TrendingUp" as const, title: "Sales", description: "Qualifies leads in minutes, follows up relentlessly and keeps your CRM up to date." },
  { icon: "Headphones" as const, title: "Support", description: "Answers customer questions 24/7 across email, chat and phone, escalating what matters." },
  { icon: "ClipboardList" as const, title: "Admin", description: "Handles data entry, scheduling and the repetitive tasks that eat your team's week." },
  { icon: "Sparkles" as const, title: "Marketing", description: "Drafts on-brand content, schedules campaigns and reports on what's working." },
  { icon: "Banknote" as const, title: "Finance", description: "Processes invoices, prepares reconciliations and flags exceptions for review." },
  { icon: "Workflow" as const, title: "Operations", description: "Connects your systems and runs multi-step workflows without manual hand-offs." },
  { icon: "Users" as const, title: "HR", description: "Screens applicants, runs onboarding and answers routine people questions." },
  { icon: "BarChart3" as const, title: "Reporting", description: "Compiles dashboards and plain-English reports automatically, on schedule." },
];

const integrations = [
  "Microsoft 365", "Teams", "SharePoint", "HubSpot", "Xero", "QuickBooks",
  "Salesforce", "Google Workspace", "Outlook", "Dynamics",
];

const faqs = [
  { q: "What exactly are AI employees?", a: "They're a fully managed AI system that performs real work inside your business: answering enquiries, replying to email, processing documents, updating your CRM and running workflows. Unlike a chatbot, they take action across your tools, 24/7." },
  { q: "Will they replace my staff?", a: "No. They remove the repetitive, low-value work your team dislikes so they can focus on customers, growth and the work that needs a human. Most businesses redeploy time, not people." },
  { q: "How long until they're working?", a: "After your free strategy session, an initial deployment is typically live within a few weeks, starting with your highest-impact workflow so you see value fast." },
  { q: "Which systems do they connect to?", a: "Microsoft 365, Google Workspace, Teams, SharePoint, HubSpot, Salesforce, Xero, QuickBooks, Dynamics, Outlook and most tools with an API." },
  { q: "Is my business data secure?", a: "Yes. It runs on dedicated, isolated infrastructure with permissioned access and full audit trails, and your data is never used to train AI models. XoomAI is backed by XoomCloud, an Australian managed IT and security provider." },
  { q: "Do I need technical staff to run it?", a: "No. XoomAI builds, hosts, monitors and continuously improves your AI employees. You get the outcomes without needing developers in-house." },
  { q: "How much does it cost?", a: "It's designed to cost far less than a part-time hire, with pricing confirmed after your free strategy session once we understand the workflows you want automated." },
  { q: "What size business is this for?", a: "It's best suited to established Australian businesses with 5+ staff and repeatable work across multiple systems, including professional services, trades, construction, accounting, legal, healthcare, manufacturing and retail." },
  { q: "What happens in the free strategy session?", a: "In a 45-minute call we map where AI employees would save you the most time and money, and outline a practical, secure plan. No obligation." },
  { q: "Is XoomAI Australian?", a: "Yes. Australian owned and operated, with Australian data handling and a Privacy Act first approach, backed by XoomCloud's managed IT and security expertise." },
];

export default function YourAiEmployeePage() {
  return (
    <div className="relative min-h-screen bg-background">
      <div className="fixed inset-0 -z-10 bg-background" aria-hidden />
      <LandingNav />
      <LandingHero badge="Built for established Australian businesses" qualification="Best suited to established Australian businesses with 5+ staff and repeatable work across multiple systems. Your strategy session is free; our fully managed service is a paid engagement." />

      {/* Trusted by */}
      <section className="border-y border-border/60 py-10">
        <div className="container-xa">
          <p className="text-center text-xs uppercase tracking-[0.2em] text-muted-2">
            Trusted by Australian business owners across trades, professional services & more
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {["OEMX Diesel", "Stirling Supports", "Avanti Book Keepers", "Acquira Wealth Partners", "Informed Design", "Elite Structures"].map((l) => (
              <span key={l} className="font-display text-sm font-semibold tracking-wide text-muted">{l}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Approved client video testimonial */}
      <section id="client-story" aria-labelledby="client-story-title" className="scroll-mt-24 py-14 md:py-20">
        <div className="container-xa">
          <div className="mx-auto grid max-w-5xl items-center gap-8 rounded-3xl border border-primary/20 bg-primary/[0.04] p-5 sm:p-8 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:p-10">
            <figure className="mx-auto w-full max-w-[340px]">
              <video
                controls
                playsInline
                preload="none"
                width={720}
                height={1280}
                poster="/images/testimonials/lucynda-mcdonald-stirling-supports.jpg"
                aria-label="Video testimonial from Lucynda McDonald, Director of Stirling Supports"
                aria-describedby="client-story-caption"
                className="aspect-[9/16] w-full rounded-2xl bg-black shadow-2xl"
              >
                <source src="/videos/testimonials/lucynda-mcdonald-stirling-supports.mp4" type="video/mp4" />
                Your browser does not support embedded video. <a href="/videos/testimonials/lucynda-mcdonald-stirling-supports.mp4">Watch Lucynda’s testimonial.</a>
              </video>
              <figcaption id="client-story-caption" className="mt-3 text-center text-xs text-muted">2-minute client testimonial · Captions included in the video</figcaption>
            </figure>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Client story · Stirling Supports</p>
              <h2 id="client-story-title" className="mt-4 font-display text-3xl font-semibold leading-tight text-foreground md:text-4xl">From days of invoicing to hours.</h2>
              <p className="mt-5 text-base leading-relaxed text-muted">At Stirling Supports, Lucynda’s team generated 150–200 invoices a week. Hear how XoomAI helped with invoicing, enquiries, service agreements and business reporting.</p>
              <blockquote className="mt-6 font-display text-xl font-medium leading-relaxed text-foreground">“What was taking me three to four days out of my week literally takes me three to four hours.”</blockquote>
              <div className="mt-7 border-l-2 border-primary pl-4">
                <p className="font-semibold text-foreground">Lucynda McDonald</p>
                <p className="mt-1 text-sm text-muted">Director, Stirling Supports</p>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted">Lucynda’s experience relates to Stirling Supports’ workflows. Outcomes vary by business and implementation.</p>
              <Link href="#book" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary/85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">Explore AI employees for your business</Link>
            </div>
          </div>
        </div>
      </section>

      {/* What it can do */}
      <section className="py-16 md:py-24">
        <div className="container-xa">
          <SectionHeading eyebrow="Capabilities" title="What can your AI employees do?" subtitle="Start with the repeatable work slowing your team down. Expand as your business needs." />
          <div className="mt-12">
            <FeatureGrid features={capabilities} columns={4} />
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 md:py-24">
        <div className="container-xa">
          <SectionHeading eyebrow="How it works" title="From first call to working AI employees" subtitle="A clear, managed path. We do the heavy lifting." />
          <div className="relative mt-14 grid gap-6 md:grid-cols-4">
            <div className="pointer-events-none absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent md:block" aria-hidden />
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i} className="relative">
                <div className="relative z-10 grid size-14 place-items-center rounded-2xl border border-border bg-surface font-display text-lg font-bold text-primary ring-1 ring-inset ring-primary/25">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-4 flex items-center gap-2">
                  <IconBadge name={s.icon} size="sm" />
                  <h3 className="font-display text-lg font-semibold text-foreground">{s.title}</h3>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="py-14 md:py-20">
        <div className="container-xa">
          <div className="mx-auto max-w-4xl">
            <div className="mb-6 text-center">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Watch
              </span>
              <h2 className="mt-2 font-display text-2xl font-semibold text-foreground md:text-3xl">
                See your AI employees in action
              </h2>
            </div>
            <HeyGenVideo src="https://app.heygen.com/embeds/623a4bff1b1d4d3d9e031a35fa81cf51" poster="https://dynamic.heygen.ai/aws_pacific/avatar_tmp/59ef09acf8284df287d5bcd2b861a1f4/v8SSJ5vUZ8jHvoHTlx9oJYWz9kxZbMF3z/623a4bff1b1d4d3d9e031a35fa81cf51.jpeg" title="XoomAI: meet your AI employees" />
          </div>
        </div>
      </section>

      {/* Client result: verified facts only (HubSpot deal + Fireflies notes, see XOO-1040 evidence) */}
      <section className="py-16 md:py-24">
        <div className="container-xa">
          <SectionHeading
            eyebrow="Client results"
            title="Real Australian businesses, real work automated"
            subtitle="What was slowing a client down, and what their AI employees now handle."
          />
          <article className="mx-auto mt-12 grid max-w-5xl gap-8 rounded-3xl border border-border bg-white/[0.03] p-7 shadow-[0_0_60px_-30px_rgba(34,211,238,0.5)] md:grid-cols-[1fr_1fr] md:p-10">
            <div>
              <p className="font-display text-2xl font-semibold text-foreground">OEMX Diesel</p>
              <p className="mt-1 text-sm text-muted">Diesel and fabrication · live since mid 2026</p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-primary">The problem</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Admin overhead, time tracking and workflow coordination were eating the team&apos;s week, with little
                real-time view of the numbers.
              </p>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-primary">What we automated</p>
              <ul className="mt-2 space-y-2">
                {[
                  "Weekly timesheet checks and payroll summaries, ready for Xero",
                  "Supplier bills checked, matched to purchase orders and drafted in Xero for approval",
                  "AI employees working across finance, operations and reporting",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden /> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-center rounded-2xl bg-gradient-to-r from-[#6d3bf5]/15 to-[#0891b2]/15 p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">The result</p>
              <p className="mt-3 font-display text-2xl font-semibold leading-snug text-foreground md:text-3xl">
                The automated payroll summary matched the manual one exactly and caught 3 human errors.
              </p>
            </div>
          </article>
          <div className="mt-10 text-center">
            <a
              href="#book"
              className="inline-flex h-13 items-center justify-center rounded-full bg-gradient-to-r from-[#6d3bf5] to-[#0891b2] px-8 py-3.5 text-base font-semibold text-white shadow-[0_12px_34px_-10px_rgba(34,211,238,0.6)] transition-transform hover:-translate-y-0.5"
            >
              Book my free session
            </a>
            <p className="mt-3 text-sm text-muted">A free strategy call. We map where AI employees save you the most time.</p>
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-16 md:py-24">
        <div className="container-xa">
          <SectionHeading eyebrow="Integrations & control" title="Works inside the tools you already use" subtitle="We agree system access, approval points and escalation rules before deployment. Your team keeps control of decisions that matter." />
          <div className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
            {integrations.map((name, i) => (
              <Reveal key={name} delay={i % 5}>
                <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-foreground shadow-[0_0_30px_-14px_rgba(34,211,238,0.6)] backdrop-blur-sm transition-colors hover:border-primary/40">
                  <span className="size-1.5 rounded-full bg-primary" /> {name}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <div className="container-xa">
          <SectionHeading eyebrow="Why AI employees" title="Managed for you. Controlled by you." />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <Reveal key={b.title} delay={i}>
                  <div className="h-full rounded-2xl border border-border bg-white/[0.03] p-7 backdrop-blur-sm">
                    <span className="grid size-12 place-items-center rounded-xl bg-primary/12 text-primary ring-1 ring-inset ring-primary/25">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{b.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{b.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ROI calculator */}
      <section className="py-16 md:py-24">
        <div className="container-xa">
          <details className="mx-auto max-w-4xl rounded-2xl border border-border bg-white/[0.03] p-6 md:p-8">
            <summary className="cursor-pointer font-display text-xl font-semibold text-foreground">Estimate the time your business could save</summary>
            <p className="mt-4 text-sm leading-relaxed text-muted">Optional calculator: explore an estimate based on your own inputs. This is an illustration, not a quote or a guaranteed saving.</p>
            <div className="mt-8"><RoiCalculator /></div>
          </details>
        </div>
      </section>

      <FAQ items={faqs} eyebrow="FAQ" title="Everything you're wondering" />

      {/* Final CTA + form */}
      <section id="book" className="scroll-mt-20 py-16 md:py-24">
        <div className="container-xa">
          <div className="ring-gradient rounded-3xl">
            <div className="relative overflow-hidden rounded-3xl border border-border bg-white/[0.02] p-6 md:p-12">
              <div className="glow-radial pointer-events-none absolute inset-x-0 top-0 h-56" aria-hidden />
              <div className="relative grid gap-10 lg:grid-cols-2">
                <div>
                  <h2 className="font-display text-3xl font-semibold text-foreground md:text-4xl">
                    Ready to Hire Your <span className="text-gradient">AI Employees?</span>
                  </h2>
                  <p className="mt-4 text-lg text-muted">
                    Book your free strategy session in two quick steps: tell us a little about your business,
                    then pick a time in our calendar. We&apos;ll map exactly where AI employees save you the
                    most time and money, with no obligation.
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">Best suited to established Australian businesses with 5+ staff and repeatable work across multiple systems. The session is free; XoomAI’s fully managed service is a paid engagement scoped to your business.</p>
                  <ol className="mt-6 space-y-2 text-sm text-foreground">
                    <li className="flex items-center gap-2.5">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-semibold text-primary">1</span>
                      Your details (about a minute)
                    </li>
                    <li className="flex items-center gap-2.5">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/15 text-xs font-semibold text-primary">2</span>
                      Choose a time that suits you
                    </li>
                  </ol>
                  <ul className="mt-6 space-y-3">
                    {[
                      "A tailored plan for your business",
                      "Live ROI and quick-win opportunities",
                      "Australian owned · security-led · no lock-in",
                      "Speak to a real specialist, not a bot",
                    ].map((p) => (
                      <li key={p} className="flex items-start gap-2.5 text-sm text-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden /> {p}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-sm text-muted">
                    Prefer to call?{" "}
                    <a href={SITE.phoneHref} className="font-semibold text-primary hover:underline">{SITE.phone}</a>
                  </p>
                </div>
                <div>
                  <HubspotForm />
                  <p className="mt-4 text-xs leading-relaxed text-muted-2">
                    We collect your details to arrange your strategy session and follow up about it. See our{" "}
                    <Link href="/privacy" className="text-primary underline-offset-2 hover:underline">Privacy Policy</Link>{" "}
                    for how we handle your information.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* minimal footer */}
      <footer className="border-t border-border py-8">
        <div className="container-xa flex flex-col items-center justify-between gap-3 text-xs text-muted-2 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.legalName}. XoomAgent™ is a trademark of {SITE.parent}.</p>
          <p>
            Australian owned · ABN {SITE.abn} · {SITE.phone} ·{" "}
            <Link href="/privacy" className="underline-offset-2 hover:text-primary hover:underline">Privacy Policy</Link>
          </p>
        </div>
      </footer>

      <StickyCta />

      <JsonLd data={serviceSchema({ name: "AI Strategy Session", description: "Free AI Strategy Session to plan your AI employees.", href: URL, serviceType: "AI employees for business" })} />
      <JsonLd data={breadcrumbSchema([{ name: "Hire Your AI Employees", href: URL }])} />
    </div>
  );
}
