"use client";

import { useEffect, useRef, useState } from "react";
import { CTAButton } from "@/components/cta-button";
import { EmployeeAvatar } from "@/components/icon-badge";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Mail, MessageSquare } from "@/components/workspace-symbols";
import "./workspace-hero.css";

const steps = ["Weekly summary", "Hand off to Sales", "Review the draft"];
const staff = [
  { team: "chief", name: "Chief" },
  { team: "operations", name: "Operations" },
  { team: "assistant", name: "Assistant" },
  { team: "marketing", name: "Marketing" },
  { team: "sales", name: "Sales" },
  { team: "accounts", name: "Finance" },
] as const;

export function HeroV2() {
  const track = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const section = track.current;
    const stage = pin.current;
    if (!section || !stage) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const range = section.offsetHeight - stage.offsetHeight;
      if (range < 2) return;
      stage.style.setProperty("--pin-top", Math.min(0, window.innerHeight - stage.offsetHeight) + "px");
      const progress = Math.min(1, Math.max(0, -section.getBoundingClientRect().top / range));
      stage.style.setProperty("--travel", String(progress));
      setStep(Math.min(2, Math.floor(progress * 3)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = new ResizeObserver(schedule);
    observer.observe(section);
    observer.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    update();
    return () => { observer.disconnect(); window.removeEventListener("scroll", schedule); cancelAnimationFrame(frame); };
  }, []);

  function choose(index: number) {
    const section = track.current;
    const stage = pin.current;
    if (!section || !stage) return;
    const range = section.offsetHeight - stage.offsetHeight;
    if (range > 1) {
      const top = window.scrollY + section.getBoundingClientRect().top;
      window.scrollTo({ top: top + range * [0, 0.5, 0.91][index], behavior: "instant" });
    }
    setStep(index);
  }

  return <>
    <section className="flight-track" ref={track} aria-label="XoomHQ product walkthrough">
      <div className="flight-pin" ref={pin} data-step={step}>
        <div className="container-xa flight-layout">
          <div className="flight-copy">
            <div className="hq-signature"><span>XoomHQ <small>by XoomAI</small></span></div>
            <h1>Your AI workforce.<br/><em>One workspace.</em></h1>
            <p>Ask Chief for the weekly numbers. Pass the follow-up to Sales. Your managed AI team does the work in XoomHQ, ready for your review.</p>
            <CTAButton booking eventLabel="herov2_primary">Book a Free AI Workflow Audit <ArrowRight size={16} /></CTAButton>
            <a className="hero-live-demo" href="https://demo.xoomai.com.au" target="_blank" rel="noopener noreferrer" data-cta="herov2_live_demo"><span className="hero-live-dot" aria-hidden="true"/>Try the live demo <ArrowUpRight size={15}/></a>
            <a className="flight-skip" href="#client-proof">Skip the demo <ArrowDown size={14}/></a>
          </div>
          <div className="flight-demo">
            <div className="flight-perspective">
              <div className="flight-mascot" aria-hidden="true">
                <div className="mascot-floor" />
                <div className="mascot-turn">
                  <svg viewBox="17 28 216 184" className="mascot-portrait" focusable="false">
                    <defs><clipPath id="headphone-silhouette">
                      <path fillRule="evenodd" clipRule="evenodd" d="M23 138Q24 118 35 111L36 99Q42 77 53 65Q52 54 67 53Q123 11 185 53Q199 52 200 66Q214 84 217 108Q227 116 227 140Q226 165 216 173Q208 181 197 180Q193 197 183 201Q169 206 124 206Q83 207 67 201Q57 197 52 179Q39 179 30 169Q23 162 23 138ZM79 53Q123 25 174 53Q158 58 139 75Q126 73 115 76Q97 58 79 53ZM47 100Q49 89 58 79L62 91Q55 93 51 103ZM200 86L202 80Q210 94 210 102L205 101Z" />
                    </clipPath></defs>
                    <image href="/images/xoomhq/hq-robot-headphones.webp" width="256" height="256" clipPath="url(#headphone-silhouette)" />
                  </svg>
                </div>
              </div>
              <div className="flight-window" aria-label="XoomHQ demo workspace">
                <div className="flight-toolbar"><i aria-hidden="true"><b/><b/><b/></i><strong><EmployeeAvatar team={step === 2 ? "sales" : "chief"} size={22}/>{step === 2 ? "Sales" : "Chief"}</strong><span>Demo workspace</span></div>
                <div className="flight-sidebar"><small>Workspace</small>{staff.map(member => {
                  const face = <><EmployeeAvatar team={member.team} size={25}/>{member.name}</>;
                  if (member.team === "chief" || member.team === "sales") {
                    const index = member.team === "chief" ? 0 : 2;
                    return <button key={member.team} type="button" aria-label={`Open ${member.name} conversation`} className={(step === 2 ? 2 : 0) === index ? "active" : ""} onClick={() => choose(index)}>{face}</button>;
                  }
                  return <div key={member.team}>{face}</div>;
                })}</div>
                <div className="flight-chat" key={step} aria-live="off">
                  {step === 0 && <><span className="chat-author">Chief</span><div className="chat-bubble"><strong>Your weekly sales summary is ready.</strong><ul><li>12 new enquiries</li><li>4 demos booked</li><li>3 follow-ups due Friday</li></ul></div></>}
                  {step === 1 && <><span className="chat-author">You → Chief</span><div className="chat-request">Can you add next steps for the demos and prepare a follow-up email?</div><div className="chat-route"><EmployeeAvatar team="chief" size={29}/><span/><ArrowRight size={14}/><EmployeeAvatar team="sales" size={29}/></div></>}
                  {step === 2 && <><span className="chat-author">Sales</span><div className="chat-bubble"><small className="draft-subject">Draft email · Demo follow-up</small><strong>Next steps for your demo</strong><p>Thanks for your enquiry. Who should join the demo, and what time works for your team?</p></div></>}
                </div>
                <div className="flight-input" aria-hidden="true"><span>＋</span>Message {step === 2 ? "Sales" : "Chief"}<span>↑</span></div>
                <div className="flight-output" key={'output'+step}>
                  <EmployeeAvatar team={step === 0 ? "chief" : "sales"} size={42}/>
                  <span><small>{["Chief", "Chief → Sales", "Sales"][step]}</small><strong>{["Weekly summary ready", "Follow-up assigned", "Email draft for review"][step]}</strong></span>
                  {step===2 ? <Mail size={21}/> : step===1 ? <MessageSquare size={21}/> : <Check size={21}/>}
                </div>
              </div>
            </div>
            <div className="flight-controls" role="group" aria-label="Select a demo scene">{steps.map((name,i) => <button type="button" key={name} aria-pressed={step===i} onClick={()=>choose(i)}><i aria-hidden="true"/>{name}</button>)}</div>
            <div className="flight-foot"><span className="flight-scroll"><ArrowDown size={14}/> Scroll through the demo</span><a href="/images/xoomhq/chief-workspace.webp" target="_blank" rel="noreferrer">View app screenshot ↗</a></div>
          </div>
        </div>
      </div>
    </section>
    <div className="container-xa" id="client-proof"><div className="hq-metrics"><p>Across XoomAgent™ deployments<small>Indicative aggregate activity</small></p>{[["48,000+","Tasks automated"],["12,400+","Calls answered"],["9,200+","Hours returned"]].map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div></div>
  </>;
}
