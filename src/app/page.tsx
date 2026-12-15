import type { Metadata } from "next";
import Link from "next/link";
import { WorkspaceTour } from "@/components/sections/project-workspace";
import { ComputerFeature, TrainingAndApps } from "@/components/sections/workspace-tour";
import { HeroV2 } from "@/components/sections/hero-v2";
import { Section, SectionHeading } from "@/components/sections/section";
import Image from "next/image";
import { CardGrid, type LinkCard } from "@/components/sections/card-grid";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { TrustSection } from "@/components/sections/trust-section";
import { TestimonialCard } from "@/components/sections/testimonial";
import { IntegrationMap } from "@/components/sections/integration-map";
import { FAQ } from "@/components/sections/faq";
import { CTABlock } from "@/components/sections/cta-block";
import { industries } from "@/content/industries";
import { JsonLd, productSchema } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: { absolute: "AI Automation Australia | Deploy Your First AI Employee | XoomAI" },
  description:
    "XoomAgent™ helps Australian businesses automate email, documents, customer enquiries, CRM updates, lead follow-up and internal workflows — a fully managed AI workforce by XoomAI.",
  alternates: { canonical: "/" },
};

const capabilities = [
  { icon: "TrendingUp" as const, title: "Sales Representative", description: "Qualifies and follows up every lead in minutes, and keeps your CRM up to date and clean." },
  { icon: "Headphones" as const, title: "Customer Service Rep", description: "Answers enquiries 24/7 across email, chat and phone, escalating anything that needs a human." },
  { icon: "Briefcase" as const, title: "Executive Assistant", description: "Manages inboxes, calendars and the daily admin that quietly eats your team's week." },
  { icon: "Banknote" as const, title: "Accounts Officer", description: "Processes invoices, reconciliations and payment follow-ups, ready for your review." },
  { icon: "Workflow" as const, title: "Operations Coordinator", description: "Runs multi-step workflows across your systems — no copy-paste, no manual hand-offs." },
  { icon: "Sparkles" as const, title: "Marketing Coordinator", description: "Drafts on-brand content, schedules campaigns and reports on what's working." },
  { icon: "Users" as const, title: "HR & Recruitment", description: "Screens applicants, runs consistent onboarding and answers routine people questions." },
  { icon: "BookOpen" as const, title: "Knowledge Assistant", description: "Answers staff questions from your documents, SOPs and policies — accurately and on brand." },
];

const roleAvatars = ["sales", "support", "assistant", "accounts", "operations", "marketing", "people", "knowledge"];

const processSteps = [
  { title: "Audit", description: "We map your workflows and find the highest-impact automation opportunities in a free AI Workflow Audit." },
  { title: "Build", description: "We configure XoomAgent™ for your business — workflows, knowledge and guardrails." },
  { title: "Integrate", description: "We connect it securely to your inboxes, CRM, documents and line-of-business systems." },
  { title: "Train", description: "We tune the agent on your processes and bring your team up to speed." },
  { title: "Optimise", description: "We monitor, measure and continuously improve performance as part of the managed service." },
];

const homeFaqs = [
  { q: "What exactly is XoomAgent™?", a: "XoomAgent™ is a fully managed AI employee for your business — an agent runtime connected to your inboxes, documents, CRM and internal tools. It automates real work like triaging email, qualifying leads, processing documents and updating systems, and it's fully managed by XoomAI." },
  { q: "Is this just a chatbot?", a: "No. A chatbot only chats. XoomAgent™ takes action — it reads and routes email, updates your CRM, processes documents and runs multi-step workflows across your systems, with permissioned access and full audit trails." },
  { q: "Will AI replace my staff?", a: "No. It removes the repetitive admin your team dislikes so they can focus on customers, judgement and growth. Most clients redeploy time, not headcount." },
  { q: "How is our data kept secure?", a: "XoomAgent™ runs on dedicated, isolated infrastructure — not shared multi-tenant AI. Your data is never used to train AI models, access is permissioned and least-privilege, and every action is logged. XoomAI is a brand of XoomCloud, an Australian managed IT and security provider." },
  { q: "How do we get started?", a: "Book a free AI Workflow Audit. In 30 minutes we'll map where AI can save your team time and show you exactly what XoomAgent™ can automate — no obligation." },
  { q: "How much does it cost?", a: "Pricing is tailored to the AI Employees you choose and the workflows involved — so you only pay for the roles you need. Book a free AI Workflow Audit and we'll recommend the right roles and give you a clear, fully-managed quote with no lock-in." },
];

const industryCards: LinkCard[] = industries.map((i) => ({
  title: i.nav,
  description: i.cardSummary,
  href: `/industries/${i.slug}`,
  icon: i.icon,
}));

export default function HomePage() {
  return (
    <>
      <HeroV2 />

      <WorkspaceTour />
      <ComputerFeature />
      <TrainingAndApps />
      <IntegrationMap />

      <Section id="workforce">
        <div className="hq-directory-heading"><div><p className="hq-kicker">XoomAgent™ roles</p><h2>Who’s on your team?</h2></div><p>Start with the work that keeps landing on your desk. Each AI employee has a defined role and works in the tools your team already uses.</p></div>
        <ul className="hq-roster">{capabilities.map((role, i) => <li key={role.title}><Image src={`/images/xoomhq/companions/${roleAvatars[i]}.svg`} width={52} height={52} alt="" /><div><h3>{role.title}</h3><p>{role.description}</p></div></li>)}</ul>
        <Link href="/xoomagent" className="hq-directory-link">Explore all 60 AI employee roles →</Link>
      </Section>

      <section className="hq-client-band" aria-label="Pure Private Wealth client result">
        <div className="container-xa">
          <div><p>Pure Private Wealth</p><h2>The paperwork behind financial advice.</h2><p>Preparing a Statement of Advice used to take the firm more than a week. Its Paraplanner XoomAgent™ now brings the meeting notes, client files and templates together.</p></div>
          <div><strong>About one hour</strong><span>SOA preparation at Pure Private Wealth</span><small>Client-reported outcome. Results vary by workflow.</small></div>
        </div>
      </section>

      {/* Industry selector */}
      <Section id="industries">
        <SectionHeading
          eyebrow="By Industry"
          title="AI built for the way your industry works"
          subtitle="XoomAgent™ is configured around the workflows, systems and compliance needs of your sector."
        />
        <div className="mt-12">
          <CardGrid cards={industryCards} columns={3} />
        </div>
        <div className="mt-8 text-center">
          <Link href="/industries" className="text-sm font-medium text-primary hover:underline">
            View all industries →
          </Link>
        </div>
      </Section>

      {/* How it works */}
      <Section id="how-it-works">
        <SectionHeading
          eyebrow="How It Works"
          title="From audit to optimised AI workforce in five steps"
          subtitle="A clear, managed path from your first workflow audit to a continuously improving AI employee."
        />
        <div className="mt-14">
          <ProcessTimeline steps={processSteps} />
        </div>
      </Section>

      <TrustSection />

      <Section className="pt-0">
        <TestimonialCard
          quote="XoomAgent™ now responds to every enquiry within minutes, day or night. It's like adding a tireless team member who never drops the ball."
          name="James M."
          role="Principal, Gold Coast Real Estate Agency"
        />
      </Section>

      <FAQ items={homeFaqs} title="Your questions, answered" />

      <CTABlock
        title="Ready to deploy your first AI employee?"
        subtitle="Book a free AI Workflow Audit. In 30 minutes we'll map exactly where XoomAgent™ can save your team time — no obligation."
      />

      <JsonLd data={productSchema()} />
    </>
  );
}
