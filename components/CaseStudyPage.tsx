import type { StaticImageData } from "next/image";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "./SiteHeader";

export type CaseStudy = { title: string; context: string; contribution: string; outcome: string; image: StaticImageData; imageAlt: string; };

export function CaseStudyPage({ title, studies }: { title: string; studies: CaseStudy[] }) {
  return (
    <main><SiteHeader />
      <header className="case-header shell"><Link href="/#my-work">← My work</Link><h1>{title}</h1></header>
      <div className="case-list shell">{studies.map((study, index) => (
        <article className="case-item" key={study.title}>
          <div className="case-item__number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</div>
          <div className="case-item__content"><h2>{study.title}</h2><dl><div><dt>CONTEXT</dt><dd>{study.context}</dd></div><div><dt>MY CONTRIBUTION</dt><dd>{study.contribution}</dd></div><div><dt>OUTCOME</dt><dd>{study.outcome}</dd></div></dl></div>
          <div className="case-item__image"><Image src={study.image} alt={study.imageAlt} sizes="(max-width: 800px) 100vw, 72vw" /></div>
        </article>
      ))}</div>
    </main>
  );
}
