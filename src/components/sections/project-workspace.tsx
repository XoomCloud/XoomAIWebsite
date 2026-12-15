"use client";

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { Check, FileText, Mail, Monitor, Search } from "@/components/workspace-symbols";
import { employees, conversations } from "./workspace-conversations";
import "./project-workspace.css";

const scheduleUrl = "/demo/wattle-street/door-schedule-rev-c.csv";
const filename = "Door schedule · Rev C.csv";
const operationsStart = 5800;
const deskStart = 8800;
const scheduleStart = 10900;
const checked = 15500;
const reportStart = 18400;
const assistantStart = 23500;
const draftStart = 27000;
const saved = 39000;
const duration = 42500;
type Door = { id: string; level: string; room: string; finish: string };

function typed(text: string, elapsed: number, start: number, span: number) {
  const fraction = Math.min(1, Math.max(0, (elapsed - start) / span));
  return text.slice(0, Math.floor(text.length * fraction));
}

function BotName({index}: {index: number}) {
  const bot = employees[index];
  return <><Image src={`/images/xoomhq/roles/${bot.icon}.svg`} width={19} height={19} alt=""/>{bot.name}</>;
}

export function WorkspaceTour() {
  const player = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const visible = useInView(player, { amount: 0.25 });
  const reducedMotion = useReducedMotion();
  const [time, setTime] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [artifact, setArtifact] = useState<"schedule" | "draft" | null>(null);
  const [replied, setReplied] = useState<number[]>([]);
  const [foreground, setForeground] = useState(true);
  const [doors, setDoors] = useState<Door[] | null>(null);
  const [fileError, setFileError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  
  const transcript = useRef<HTMLDivElement>(null);
  const owner = time < operationsStart ? 0 : time < assistantStart ? 1 : 2;
  const thread = selected ?? owner;
  const person = employees[thread];
  const conversation = conversations[thread];
  const inspecting = artifact !== null;
  const finished = time >= duration;
  const playing = !finished && selected === null && !inspecting && reducedMotion === false;
  const clock = artifact === "draft" ? duration : artifact === "schedule" ? checked : time;
  const opened = clock >= scheduleStart;
  const compose = clock >= draftStart;
  const verified = clock >= checked;
  const approval = clock >= saved;
  const attached = clock >= saved - 1700;
  const scheduledDesk = (time >= deskStart && time < reportStart) || (compose && !finished);
  const computer = inspecting || (selected === null && scheduledDesk);
  const loading = opened && doors === null;
  const row = doors?.find(door => door.id === "D-12");
  const subject = row ? `RFI 014 · Door ${row.id} finish` : "";
  const body = row ? `Hi Alex,\n\n${row.finish ? "Please confirm the listed finish" : "Could you confirm the finish"} for door ${row.id} in the Level ${row.level} ${row.room.toLowerCase()}? Revision C ${row.finish ? "lists " + row.finish : "leaves the finish blank"}. I’ve attached the schedule for reference.\n\nThanks,\nWattle Street project team` : "";
  const target = compose ? (attached ? "attachment" : clock < draftStart + 1800 ? "recipient" : clock < draftStart + 3600 ? "subject" : "body") : opened ? (verified ? "finish" : clock < scheduleStart + 1900 ? "search" : "match") : "file";
  const speaker = compose ? "Executive Assistant" : "Operations Manager";
  const team = compose ? "assistant" : "operations";
  useEffect(() => {
    if (!opened || doors) return;
    const abort = new AbortController();
    async function openFile() {
      try {
        const response = await fetch(scheduleUrl, { signal: abort.signal });
        if (!response.ok) throw new Error("Schedule unavailable");
        const lines = (await response.text()).trim().split(/\r?\n/).slice(1);
        const rows = lines.map(line => {
          const [id, level, room, finish] = line.split(",");
          return { id, level, room, finish };
        });
        if (!rows.some(door => door.id === "D-12" && door.finish !== undefined)) throw new Error("Missing schedule entry");
        if (!abort.signal.aborted) setDoors(rows);
      } catch {
        if (!abort.signal.aborted) setFileError(true);
      }
    }
    void openFile();
    return () => abort.abort();
  }, [opened, doors, attempt]);

  useEffect(() => {
    const sync = () => setForeground(!document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  useEffect(() => {
    if (!visible || !foreground || !playing || loading) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const delta = now - last;
      last = now;
      setTime(value => Math.min(duration, value + delta));
    }, 80);
    return () => window.clearInterval(timer);
  }, [foreground, visible, playing, loading]);

  useLayoutEffect(() => {
    const pane = surface.current;
    const pointer = cursor.current;
    const item = pane?.querySelector<HTMLElement>(`[data-point="${target}"]`);
    if (!pane || !item || !pointer) return;
    function position() {
      if (!pane || !pointer || !item) return;
      const origin = pane.getBoundingClientRect();
      const rect = item.getBoundingClientRect();
      pointer.style.left = Math.min(origin.width - 90, rect.left - origin.left + Math.min(100, rect.width * .68)) + "px";
      pointer.style.top = (rect.top - origin.top + Math.min(rect.height * .75, 37)) + "px";
    }
    position();
    const observer = new ResizeObserver(position);
    observer.observe(pane);
    observer.observe(item);
    return () => observer.disconnect();
  }, [target, doors, computer]);

  function selectThread(index: number) {
    setSelected(index);
    setArtifact(null);
  }

  function inspect(kind: "schedule" | "draft") {
    setSelected(kind === "schedule" ? 1 : 2);
    setArtifact(kind);
  }

  function closeComputer() {
    setSelected(thread);
    setArtifact(null);
  }

  function follow(at: number) {
    setTime(at);
    setSelected(null);
    setArtifact(null);
  }

  const messageSent = replied.includes(thread);
  const routed = reducedMotion || selected !== null || time >= operationsStart - 1900;
  const actorStatus = time < operationsStart ? "Assigning the file check" : time < reportStart ? "Checking revision C…" : time < assistantStart ? "Passing on the checked row" : time < saved ? "Drafting the architect’s email…" : "Draft ready for review";
  const ownerStatus = (i: number) => {
    if (i === owner) return actorStatus;
    if (i === 0 && owner > 0) return "Sent to Operations";
    if (i === 1 && owner > 1) return "Row D-12 checked";
    return employees[i].preview;
  };

  const incoming = selected !== null ? null : owner === 0 && routed ? 1 : owner === 1 && time >= reportStart ? 2 : null;
  const reported = time >= reportStart;
  const revealed = selected !== null || reducedMotion || finished ? 4 : Math.min(4, 2 + Math.floor((time - [0,operationsStart,assistantStart][owner]) / 1050));
  useLayoutEffect(() => {
    const list = transcript.current;
    if (list) list.scrollTop = messageSent || (selected === null && !reducedMotion) ? list.scrollHeight : 0;
  }, [thread, messageSent, revealed, computer, owner, routed, selected, finished, reducedMotion, reported]);

  function askFollowUp() {
    if (computer) return closeComputer();
    if (!messageSent) {
      setSelected(thread);
      setReplied(previous => [...previous, thread]);
      return;
    }
    if (thread === 1) return inspect("schedule");
    if (thread === 2) return inspect("draft");
    follow(0);
  }
  const actionLabel = computer ? "Back to conversation" : !messageSent ? conversation.question : thread === 1 ? "Inspect revision C" : thread === 2 ? "Review email draft" : "Follow Chief’s handoff";
  return <section className="hq-tour container-xa" id="workspace-demo" aria-labelledby="workspace-demo-title">
    <div className="tour-intro"><p className="hq-kicker">Inside XoomHQ</p><h2 id="workspace-demo-title">Watch your project team work.</h2><p>Open the Wattle Street project with Chief. Follow a missing door finish from the site notes to an email ready for your approval.</p></div>
    <div className="mac-window" ref={player} aria-label="XoomHQ demo workspace">
      <aside className="mac-roster" aria-label="Employee conversations">{employees.map((member,i) =>
        <Fragment key={member.name}>
          {"group" in member && <span className="mac-group">{member.group}</span>}
          <button type="button" aria-label={member.name + " conversation"} aria-pressed={thread === i} data-incoming={incoming === i || undefined} onClick={() => selectThread(i)}>
            <Image src={`/images/xoomhq/companions/${member.icon}.svg`} width={36} height={36} alt=""/>
            <span className="mac-row-copy"><strong>{member.name}</strong><small>{incoming === i ? "Incoming handoff…" : ownerStatus(i)}</small></span>
            <time>{member.stamp}</time>
          </button>
        </Fragment>)}</aside>
      <div className="mac-title"><Image src={`/images/xoomhq/roles/${person.icon}.svg`} width={22} height={22} alt=""/><strong>{person.name}</strong><span>Demo workspace</span></div>
      <div className="mac-mobile-head"><span aria-hidden="true">● ● ●</span><select value={thread} onChange={e=>selectThread(Number(e.target.value))} aria-label="Employee conversation">{employees.map((member,i)=><option key={member.name} value={i}>{member.name}</option>)}</select></div>
      <div className="mac-thread" ref={transcript} inert={computer} key={thread} aria-label={person.name + " messages"}>
        {thread === 1 && <span className="mac-routing mac-received">From <BotName index={0}/></span>}
        {thread === 2 && <span className="mac-routing mac-received">From <BotName index={1}/></span>}
        {conversation.dialogue.slice(0,revealed).map((line,i)=><div key={line} className={i % 2 ? "mac-bubble mac-out" : "mac-bubble"}>{line}</div>)}
        {thread === 0 && routed && <button className="mac-routing" onClick={()=>follow(operationsStart)}>Handed to <BotName index={1}/> →</button>}
        {thread === 1 && <div className="mac-links"><button onClick={()=>inspect("schedule")}><FileText size={15}/> {filename}</button></div>}
        {thread === 1 && (reducedMotion || selected !== null || reported) && <>{row && <div className="mac-bubble">{row.id}, Level {row.level}, {row.room.toLowerCase()}. {row.finish ? "The listed finish needs confirmation." : "The finish cell is blank."} I’ve passed the row to our assistant.</div>}<button className="mac-routing" onClick={()=>follow(assistantStart)}>Handed to <BotName index={2}/> →</button></>}
        {thread === 2 && (selected !== null || finished) && <div className="mac-bubble">I’ve put the question in a draft with revision C attached. It’s ready for you to read.<div className="mac-links"><button onClick={()=>inspect("draft")}><Mail size={15}/> Review email draft</button></div></div>}
        {messageSent && <><div className="mac-bubble mac-out">{conversation.question}</div><div className="mac-bubble">{conversation.answer}</div></>}
        {selected !== null && <button className="mac-routing" onClick={()=>follow(finished ? 0 : time)}>{finished ? "Follow the handoff again" : "Return to the project handoff"} →</button>}
        {reducedMotion && selected === null && thread === 2 && !finished && <button className="mac-routing" onClick={()=>inspect("draft")}>Open the email draft →</button>}
      </div>
      {computer && <div className="project-screen" ref={surface}>
          <div className="project-bar"><Monitor size={17}/> Team Computer <span>{compose ? "Mail" : "Project files"}</span><button type="button" aria-label="Close team computer" onClick={closeComputer}>×</button></div>
          <div className="project-folder" inert={opened}><small>Wattle Street / Project files</small>
            <div className="project-file"><FileText size={18}/> Monday site notes</div>
            <button type="button" data-point="file" className={'project-file ' + (clock >= deskStart + 800 ? "picked" : "")} onClick={() => inspect("schedule")}><FileText size={18}/>{filename}</button>
          </div>
          {opened && <div className="project-sheet" inert={compose}>
            <div className="sheet-head"><FileText size={17}/><strong>{filename}</strong></div>
            {loading ? <p>{fileError ? <button type="button" onClick={() => {setFileError(false);setAttempt(v => v + 1);}}>Retry opening schedule</button> : "Opening schedule…"}</p> : <>
              <div className="sheet-search" data-point="search"><Search size={14}/><span>{typed("D-12",clock,scheduleStart + 350,1400) || "Find in schedule"}</span></div>
              <table><thead><tr><th>Door</th><th>Level</th><th>Room</th><th>Finish</th></tr></thead><tbody>{doors?.map(door => <tr key={door.id} className={door.id === row?.id && clock >= scheduleStart + 1900 ? "matched" : ""}><td data-point={door.id === row?.id ? "match" : undefined}>{door.id}</td><td>{door.level}</td><td>{door.room}</td><td data-point={door.id === row?.id ? "finish" : undefined} className={door.id === row?.id && verified ? "checked" : ""}>{door.finish || <span className="sr-only">Empty cell</span>}</td></tr>)}</tbody></table>
              {verified && <div className="sheet-result"><Check size={15}/> {row?.id} checked · {row?.finish || "No finish recorded"}</div>}
              {inspecting && <button className="mac-draft-action" onClick={()=>inspect("draft")}>Draft email to architect →</button>}
            </>}
          </div>}
          {compose && row && <div className="project-compose">
            <div className="compose-head"><Mail size={17}/><b>New message</b><small>{approval ? "Draft saved" : "Draft"}</small></div>
            <div className="compose-field" data-point="recipient"><span>To</span>{typed("Alex · Project architect",clock,draftStart,1900)}</div>
            <div className="compose-field" data-point="subject"><span>Subject</span>{typed(subject,clock,draftStart + 1900,1600)}</div>
            <p data-point="body" className="compose-text">{typed(body,clock,draftStart + 3500,5900)}{clock < draftStart + 9400 && <i aria-hidden/>}</p>
            {attached && <a className="compose-attachment" data-point="attachment" href={scheduleUrl} download="Door schedule - Rev C.csv"><FileText size={14}/>{filename}</a>}
            {approval && <div className="compose-approval"><Check size={15}/> Ready for your review</div>}
          </div>}
          <div ref={cursor} className={'project-pointer ' + team} aria-hidden="true" hidden={inspecting || loading || approval || reducedMotion === true}><i/><span>{speaker}</span></div>
        </div>}
      <button type="button" className="mac-composer" onClick={askFollowUp}><span className="mac-plus" aria-hidden="true">＋</span><span>{actionLabel}</span><span className="mac-send" aria-hidden="true">↑</span></button>
    </div>
  </section>;
}
