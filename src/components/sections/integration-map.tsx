"use client";

import Image from "next/image";
import { useState } from "react";
import "./integration-map.css";

const vendors = [
  { id: "microsoft", name: "Microsoft 365", area: "Email & documents", title: "From an inbox to a project file.", text: "An assistant can read an Outlook enquiry, find the matching document in SharePoint and prepare a reply for review.", steps: ["Outlook enquiry", "SharePoint file", "Draft reply"] },
  { id: "google", name: "Google Workspace", area: "Email & calendars", title: "Find a time from the email thread.", text: "Your assistant can pick up a meeting request in Gmail, check the team’s Google Calendar and draft a reply with available times.", steps: ["Gmail request", "Calendar check", "Suggested times"] },
  { id: "hubspot", name: "HubSpot", area: "Sales & CRM", title: "Give the next sales call some context.", text: "A sales agent can match a new enquiry to the right contact, summarise their last conversation and queue a follow-up for the deal owner.", steps: ["Incoming enquiry", "Contact history", "Follow-up task"] },
  { id: "salesforce", name: "Salesforce", area: "Sales & CRM", title: "Carry the meeting notes into the deal.", text: "After a sales meeting, your agent can find the opportunity and prepare the next action from the agreed notes for the account owner.", steps: ["Meeting notes", "Opportunity", "Next action"] },
  { id: "xero", name: "Xero", area: "Finance", title: "Put overdue invoices in context.", text: "An accounts agent can review outstanding invoices in Xero, find the billing contact and prepare a reminder for your team to approve.", steps: ["Invoice check", "Billing contact", "Draft reminder"] },
  { id: "myob", name: "MYOB", area: "Finance", title: "Check the bill before it reaches accounts.", text: "An accounts agent can compare a supplier bill with its MYOB record and flag a difference for the person approving payment.", steps: ["Supplier bill", "Record check", "Review exception"] },
  { id: "make", name: "Make", area: "Automation", title: "Pass the job into a workflow you already run.", text: "When your team approves a request, XoomHQ can pass its details into a Make scenario that routes the work to the next system.", steps: ["Approved request", "Make scenario", "Routed task"] },
  { id: "zapier", name: "Zapier", area: "Automation", title: "Turn a website form into a follow-up.", text: "A Zap can pass a new form submission to your AI employee, who can review the enquiry and prepare the next step for sales.", steps: ["Website form", "Zap trigger", "Sales follow-up"] },
] as const;

function wire(index: number) {
  const row = Math.floor(index / 2);
  const y = 52 + row * 104;
  const left = index % 2 === 0;
  const start = left ? 254 : 746;
  const turn = left ? 347 + row * 7 : 653 - row * 7;
  return `M ${start} ${y} H ${turn} C ${left ? turn + 53 : turn - 53} ${y}, ${left ? 382 : 618} 208, ${left ? 460 : 540} 208 H 500`;
}

export function IntegrationMap() {
  const [active, setActive] = useState(0);
  const vendor = vendors[active];
  return <section id="integrations" className="integration-map container-xa" aria-labelledby="integration-title">
    <header className="integration-heading">
      <div><p className="hq-kicker">Integrations</p><h2 id="integration-title">Your tools, connected.</h2></div>
      <p>Choose an app to see how a XoomAgent™ can use it in everyday work.</p>
    </header>
    <div className="integration-console">
      <div className="connection-board" role="group" aria-label="Choose an integration">
        <svg className="connection-wires" viewBox="0 0 1000 416" preserveAspectRatio="none" aria-hidden="true">
          {vendors.map((v,i)=><path key={v.id} d={wire(i)}/>)}
          <path key={vendor.id} className="selected-wire" d={wire(active)} pathLength="1"/>
        </svg>
        <div className="connection-hub"><Image src="/images/xoomhq/app-icons/default.webp" alt="XoomHQ" width={76} height={76}/><span aria-hidden="true">XoomHQ</span></div>
        {vendors.map((v,i)=><button key={v.id} type="button" className="connection-node" aria-controls="integration-example" aria-pressed={i === active} onClick={()=>setActive(i)}>
          <span className="connection-logo"><Image src={`/images/integration-vendors/${v.id}.${v.id === "myob" ? "webp" : "svg"}`} alt="" width={56} height={34}/></span>
          <span>{v.name}</span>
        </button>)}
      </div>
      <div className="connection-example" id="integration-example" aria-live="polite" aria-atomic="true">
        <div className="connection-detail" key={vendor.id}>
          <p className="connection-category">{vendor.name} <span> / </span> {vendor.area}</p>
          <h3>{vendor.title}</h3><p>{vendor.text}</p>
          <ol>{vendor.steps.map(step=><li key={step}>{step}</li>)}</ol>
        </div>
      </div>
    </div>
    <p className="connection-note">Use a specialist system? XoomAI can also connect websites, calendars and tools with a REST API.</p>
  </section>;
}
