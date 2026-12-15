import Image from "next/image";
import type { ReactNode } from "react";

import { CTAButton } from "@/components/cta-button";
import { Reveal } from "@/components/motion/reveal";

/** Compact hero for service and industry pages. The single <h1> for the page.
 *  Pass `aside` to add a right-hand visual (2-column on desktop). */
export function InnerHero({
  eyebrow,
  title,
  subtitle,
  primaryLabel = "Book a Free AI Workflow Audit",
  secondaryLabel = "See What XoomAgent Automates",
  secondaryHref = "/xoomagent",
  stats,
  aside,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  stats?: { value: string; label: string }[];
  aside?: ReactNode;
}) {
  const copy = (
    <Reveal className="max-w-3xl">
      <div className="flex flex-wrap items-center gap-3"><Image src="/images/xoomhq/hq-robot-headphones.webp" width={36} height={36} alt="XoomHQ" className="rounded-xl" /><span className="text-sm font-semibold">{eyebrow}</span></div>
      <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] md:text-5xl lg:text-[3.25rem]">
        {title}
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-muted">{subtitle}</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <CTAButton booking size="lg" eventLabel="innerhero_primary">
          {primaryLabel}
        </CTAButton>
        <CTAButton href={secondaryHref} variant="outline" size="lg" eventLabel="innerhero_secondary">
          {secondaryLabel}
        </CTAButton>
      </div>
    </Reveal>
  );

  return (
    <section className="hq-inner relative overflow-hidden">
      <div className="container-xa relative pb-12 pt-8 md:pt-10">
        {aside ? (
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            {copy}
            <div className="hidden md:block">{aside}</div>
          </div>
        ) : (
          copy
        )}

        {stats && (
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i}>
                <div className="card-surface rounded-2xl p-5">
                  <div className="font-display text-2xl font-bold text-gradient md:text-3xl">{s.value}</div>
                  <div className="mt-1 text-sm text-muted">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
