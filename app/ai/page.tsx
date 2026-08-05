import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

const steps = [
  ["User", "UX & UI", "Components, Tokens & Patterns", "Designs", "Optional Inspiration"],
  ["Coding Agent", "Reuse or extend", "Code Components & Tokens"],
  ["Code Editor", "Review & Test", "Commit & Push"],
  ["Local Repository", "Source Code, Components, Tokens"],
  ["Remote Repository", "Version Control, Collaboration"],
  ["Hosting", "Build, Deploy, Preview"],
  ["Deployment", "Build, Test, Submit"],
  ["Web Application", "Mobile Application"],
  ["Backend Platform", "Database, Storage"],
];

export default function AiPage() {
  return (
    <main><SiteHeader />
      <header className="case-header shell ai-header"><Link href="/#my-work">← My work</Link><h1>AI Augmented UX to Code</h1><div className="ai-pill-row" aria-label="Disciplines"><span>AI</span><span>UX</span><span>Dev</span></div></header>
      <section className="ai-flow shell" aria-label="AI Augmented UX to Code workflow">
        {steps.map(([title, ...details], index) => <article key={title}><span className="ai-flow__number">{String(index + 1).padStart(2, "0")}</span><div><h2>{title}</h2>{details.map((detail) => <p key={detail}>{detail}</p>)}</div></article>)}
      </section>
    </main>
  );
}
