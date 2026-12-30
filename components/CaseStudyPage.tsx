import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

type Screen = {
  src: StaticImageData;
  alt: string;
  redact?: boolean;
};

export type CaseStudy = {
  title: string;
  context: string;
  contribution: string;
  outcome: string;
  screens: Screen[];
  phones?: [Screen, Screen];
};

const sections = [
  ["context", "CONTEXT"],
  ["contribution", "MY CONTRIBUTION"],
  ["outcome", "OUTCOME"],
] as const;

function StudySummary({ study }: { study: CaseStudy }) {
  return (
    <dl className="study-summary">
      {sections.map(([key, label]) => (
        <div key={key}>
          <dt>
            <span className={`study-icon study-icon--${key}`} aria-hidden="true" />
            {label}
          </dt>
          <dd>{study[key]}</dd>
        </div>
      ))}
    </dl>
  );
}

function Device({ screen, phone = false }: { screen: Screen; phone?: boolean }) {
  return (
    <div className={phone ? "study-phone" : "study-tablet"}>
      <div className={screen.redact ? "study-display study-display--redacted" : "study-display"}>
        <Image
          src={screen.src}
          alt={screen.alt}
          sizes={phone ? "(max-width: 620px) 44vw, 375px" : "(max-width: 1280px) 90vw, 1020px"}
        />
      </div>
    </div>
  );
}

export function CaseStudyPage({ title, studies }: { title: string; studies: CaseStudy[] }) {
  return (
    <main className="study-page">
      <header className="study-heading">
        <Link href="/#my-work" aria-label="Back to My work" className="study-back" />
        <h1>{title}</h1>
      </header>
      {studies.map((study) => (
        <article key={study.title}>
          <h2>{study.title}</h2>
          <StudySummary study={study} />
          <div className="study-gallery">
            {study.screens.map((screen) => <Device key={screen.alt} screen={screen} />)}
            {study.phones && (
              <div className="study-phones">
                {study.phones.map((screen) => <Device key={screen.alt} screen={screen} phone />)}
              </div>
            )}
          </div>
        </article>
      ))}
    </main>
  );
}
