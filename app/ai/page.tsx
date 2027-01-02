import { StudyHeading } from "@/components/StudyHeading";
import { FlipCard } from "./FlipCard";
import "./workflow.css";

const roles = ["AI", "UX", "Dev", "User"] as const;
type Role = (typeof roles)[number];
type Step = {
  title: string;
  icon?: string;
  roles?: Role[];
  details?: string;
  mobileDetails?: string;
  reverse?: string;
  mobileReverse?: string;
  previewOnLoad?: boolean;
};

const rows: Step[][] = [
  [
    {
      title: "UX & UI", icon: "figma", roles: ["UX", "AI"],
      details: "Components, Tokens & Patterns",
      mobileDetails: "Components, Tokens &\nPatterns",
      reverse: "Design with Figma Agent\nBuild interactive apps with Figma Make",
      mobileReverse: "Figma Agent\nFigma Make",
    },
    {
      title: "Designs", icon: "lovable", roles: ["UX", "AI"],
      previewOnLoad: true,
      details: "Optional Inspiration",
      reverse: "Discover new ideas\nExplore product concepts",
      mobileReverse: "Discover new ideas\nExplore concepts",
    },
  ],
  [
    {
      title: "Coding Agent", icon: "codex", roles: ["UX", "Dev", "AI"],
      details: "Reuse or extend\nCode Components & Tokens",
      mobileDetails: "Reuse, extend Code\nComponents & Tokens",
      reverse: "Translate Figma designs into code\nSynchronize design changes via MCP",
      mobileReverse: "Designs into code\nSynchronize via MCP",
    },
    { title: "Code Editor", icon: "editor", roles: ["UX", "Dev"], details: "Review & Test\nCommit & Push" },
  ],
  [{ title: "Local Repository", details: "Source Code, Components, Tokens" }],
  [{ title: "Remote Repository", icon: "github", roles: ["Dev"], details: "Version Control, Collaboration" }],
  [
    { title: "Hosting", icon: "hosting", roles: ["Dev"], details: "Build, Deploy, Preview" },
    { title: "Deployment", icon: "deployment", roles: ["Dev"], details: "Build, Test, Submit" },
  ],
  [
    { title: "Web Application", icon: "web", roles: ["User"] },
    { title: "Mobile Application", icon: "phone", roles: ["User"] },
  ],
  [{ title: "Backend Platform", icon: "backend", roles: ["Dev"], details: "Database, Storage" }],
];

function Icon({ name }: { name: string }) {
  return <span aria-hidden="true" className={`workflow-icon workflow-icon--${name.toLowerCase()}`} />;
}

function Copy({ text, mobile }: { text: string; mobile?: string }) {
  return (
    <span className="workflow-copy">
      <span className={mobile ? "desktop-only" : undefined}>{text}</span>
      {mobile && <span className="mobile-only">{mobile}</span>}
    </span>
  );
}

function StepCard({ step }: { step: Step }) {
  const front = (
    <span className={`workflow-face${step.icon === "lovable" ? " workflow-optional" : ""}`}>
      <span className="workflow-label">
        <span>{step.title}</span>
        {step.icon && (
          <span className="workflow-icons">
            <Icon name={step.icon} />
            <span className="workflow-roles">
              {step.roles?.map(role => <Icon key={role} name={role} />)}
            </span>
          </span>
        )}
      </span>
      {step.details && <Copy text={step.details} mobile={step.mobileDetails} />}
    </span>
  );

  if (!step.reverse) return front;
  return (
    <FlipCard title={step.title} front={front} previewOnLoad={step.previewOnLoad}>
      <span className="workflow-face workflow-back">
        <span className="workflow-label">AI <Icon name="AI" /></span>
        <Copy text={step.reverse} mobile={step.mobileReverse} />
      </span>
    </FlipCard>
  );
}

export default function AiPage() {
  return (
    <main className="study-page workflow-page">
      <StudyHeading title="AI Augmented UX to Code" />
      <ul className="workflow-legend" aria-label="Roles">
        {roles.map(role => <li key={role}><Icon name={role} />{role}</li>)}
      </ul>
      <section className="workflow" aria-label="AI Augmented UX to Code workflow">
        {rows.map((row, index) => (
          <div className="workflow-row" key={row[0].title}>
            {row.map(step => <StepCard key={step.title} step={step} />)}
            {index === 0 && <span className="workflow-left" aria-hidden="true" />}
          </div>
        ))}
      </section>
    </main>
  );
}
