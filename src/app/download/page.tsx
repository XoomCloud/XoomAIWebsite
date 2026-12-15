import type { Metadata } from "next";
import Image from "next/image";
import { Apple, Download, ArrowUpRight, Monitor, Check, HelpCircle } from "lucide-react";
import { SITE } from "@/lib/site";
import { XOOMHQ_RELEASE } from "@/lib/xoomhq-release";

export const metadata: Metadata = {
  title: "Download XoomHQ for Mac & Windows",
  description: `Download XoomHQ ${XOOMHQ_RELEASE.version} for Mac and Windows. Find installation instructions and help from the XoomAI team.`,
  alternates: { canonical: "/download" },
  openGraph: { title: "Download XoomHQ", description: "Your XoomHQ workspace, on your desktop. Available for Mac and Windows.", url: "/download", images: [{ url: "/images/xoomhq/app-icon.png", width: 1024, height: 1024, alt: "XoomHQ desktop app icon" }] },
};

const platforms = [
  { key: "mac" as const, name: "Mac", Icon: Apple, format: "Universal installer · .dmg", compatibility: "Apple silicon & Intel", steps: ["Download and open the .dmg file.", "Drag XoomHQ into your Applications folder.", "Open XoomHQ from Applications and follow your team’s setup instructions."] },
  { key: "windows" as const, name: "Windows", Icon: Monitor, format: "Setup installer · .exe", compatibility: "Windows desktop", steps: ["Download the .exe installer.", "Open the installer and follow the on-screen steps.", "Launch XoomHQ and follow your team’s setup instructions."] },
];

export default function DownloadPage() {
  return <div className="relative overflow-hidden bg-[#faf9fd] text-[#191628]">
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_at_top,#e9ddff_0%,transparent_65%)]" />
    <section className="container-xa relative pb-10 pt-16 text-center md:pb-14 md:pt-24" aria-labelledby="download-title">
      <Image src="/images/xoomhq/app-icon.png" width={112} height={112} alt="XoomHQ app icon" className="mx-auto drop-shadow-xl" preload />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#7041ce]">XoomHQ for desktop</p>
      <h1 id="download-title" className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">Your workspace.<br /><span className="text-[#7041ce]">Right where you work.</span></h1>
      <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#646172] md:text-lg">Bring XoomHQ to your desktop. Choose your operating system below to download the app and get started.</p>
      <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#e0d7ee] bg-white/80 px-4 py-2 text-xs font-medium text-[#5d477c]"><span className="size-1.5 rounded-full bg-[#7041ce]" /> Version {XOOMHQ_RELEASE.version} · Mac &amp; Windows</span>
    </section>
    <section className="container-xa relative pb-16 md:pb-24" aria-label="Choose your download">
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        {platforms.map(({ key, name, Icon, format, compatibility, steps }) => {
          const release = XOOMHQ_RELEASE[key];
          return <article key={key} className="flex flex-col rounded-3xl border border-[#e6dfef] bg-white p-7 shadow-[0_12px_48px_-28px_#7041ce55] md:p-9">
            <div className="flex items-center gap-4"><span className="grid size-14 place-items-center rounded-2xl bg-[#f3eefb] text-[#7041ce]"><Icon size={28} aria-hidden="true" /></span><div><h2 className="font-display text-2xl font-semibold">XoomHQ for {name}</h2><p className="mt-1 text-sm text-[#646172]">{compatibility}</p></div></div>
            <p className="mt-6 text-sm text-[#646172]">{format}<span className="mx-2" aria-hidden="true">·</span>{release.size}</p>
            <a href={release.downloadUrl} className="mt-6 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#7041ce] px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#592ba9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7041ce]"><Download size={18} aria-hidden="true" />Download for {name}</a>
            <h3 className="mt-8 text-xs font-semibold uppercase tracking-[0.14em] text-[#746b80]">Install in three steps</h3>
            <ol className="mt-4 space-y-4">{steps.map((step, i) => <li key={step} className="flex items-start gap-3 text-sm leading-relaxed text-[#646172]"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-[#f3eefb] text-[10px] font-semibold text-[#7041ce]">{i + 1}</span>{step}</li>)}</ol>
          </article>;
        })}
      </div>
      <div className="mx-auto mt-8 flex max-w-4xl flex-col items-start justify-between gap-5 rounded-2xl border border-[#e6dfef] bg-[#f2edf9] p-6 sm:flex-row sm:items-center"><div className="flex items-start gap-3"><HelpCircle className="mt-0.5 shrink-0 text-[#7041ce]" size={22} aria-hidden="true" /><div><h2 className="text-sm font-semibold">Need a hand getting set up?</h2><p className="mt-1 text-sm leading-relaxed text-[#646172]">Your XoomAI team can help with installation and workspace access.</p></div></div><a href="mailto:support@xoomai.com.au?subject=XoomHQ%20desktop%20setup" className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-[#7041ce]">Contact support <ArrowUpRight size={17} aria-hidden="true" /></a></div>
      <p className="mx-auto mt-6 flex max-w-3xl items-start justify-center gap-2 text-center text-xs leading-relaxed text-[#746b80]"><Check className="mt-0.5 shrink-0" size={14} aria-hidden="true" />Already working with XoomAI? Use the workspace details supplied by your team. Downloading the app does not create a workspace or subscription.</p>
      <details className="mx-auto mt-8 max-w-4xl rounded-xl border border-[#e6dfef] bg-white px-5 py-4 text-xs text-[#646172]"><summary className="cursor-pointer font-semibold text-[#191628]">Download details &amp; SHA-256 checksums</summary><div className="mt-4 space-y-4">{platforms.map(({key,name})=><div key={key}><p className="font-semibold">{name} · {XOOMHQ_RELEASE[key].filename}</p><code className="mt-2 block break-all rounded-lg bg-[#f7f5fa] p-3 text-[11px]">{XOOMHQ_RELEASE[key].sha256}</code></div>)}<p>For installation help, email <a className="text-[#7041ce] underline" href={SITE.emailHref}>{SITE.email}</a>.</p></div></details>
    </section>
  </div>;
}
