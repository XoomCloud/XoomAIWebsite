import Image from "next/image";
import { FileCheck2, Monitor } from "@/components/workspace-symbols";
import "./workspace-tour.css";
import styles from "./workspace-features.module.css";

const computerModes = [
  { icon: "operations", title: "Team computer", detail: "Shared files and tools" },
  { icon: "accounts", title: "Private computer", detail: "One employee’s workspace" },
];

const apps = [
  { logo: "gmail", name: "Gmail", action: "Receive the enquiry" },
  { logo: "notion", name: "Notion", action: "Find the project brief" },
  { logo: "slack", name: "Slack", action: "Ask the team" },
];

export function ComputerFeature() {
  return (
    <section id="computers" aria-labelledby="computer-title" className={`container-xa ${styles.computers}`}>
      <div>
        <p className={styles.label}>Computers</p>
        <h2 id="computer-title">Give the role a<br /> place to work.</h2>
        <p className={styles.lead}>Give one AI employee a private computer, or let a team work from the same project files.</p>
      </div>
      <figure className={styles.window}>
        <figcaption className={styles.titlebar}>
          <span aria-hidden="true" className={styles.lights}><i /><i /><i /></span>
          XoomHQ · Computers
        </figcaption>
        <div className={styles.folders} aria-hidden="true" />
        <ul className={styles.legend}>
          {computerModes.map(({ icon, title, detail }) => (
            <li key={title}>
              <Image src={`/images/xoomhq/roles/${icon}.svg`} width={30} height={30} alt="" />
              <span><strong>{title}</strong><small>{detail}</small></span>
            </li>
          ))}
        </ul>
      </figure>
    </section>
  );
}

export function TrainingAndApps() {
  return (
    <div className={`container-xa ${styles.methods}`}>
      <section aria-labelledby="training-title">
        <p className={styles.label}>Training</p>
        <h2 id="training-title">Teach it your way.</h2>
        <p className={styles.intro}>Start with a task your team already knows.</p>
        <ul className={styles.trainingList}>
          <li><span className={styles.glyph}><Monitor size={19} /></span>
            <span><strong>Show it yourself</strong><small>Walk through the task in your own tools.</small></span>
          </li>
          <li><span className={styles.glyph}><FileCheck2 size={19} /></span>
            <span><strong>Have XoomAI train it</strong><small>Give us a worked example and your rules.</small></span>
          </li>
        </ul>
      </section>
      <section aria-labelledby="connected-apps-title">
        <p className={styles.label}>Connected apps</p>
        <h2 id="connected-apps-title">Keep the tools your team knows.</h2>
        <p className={styles.intro}>Follow one enquiry across three familiar apps.</p>
        <ol className={styles.appsList}>
          {apps.map(({ logo, name, action }) => (
            <li key={name}>
              <Image src={`/images/integration-vendors/${logo}.svg`} width={24} height={24} alt="" />
              <strong>{name}</strong><small>{action}</small>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
