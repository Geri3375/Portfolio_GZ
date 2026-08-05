import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import industryImage from "@/assets/Project_Images/Abfallentsorgung1D.png";
import ecommerceImage from "@/assets/Project_Images/E1D,M.png";
import hmiImage from "@/assets/Project_Images/W1D.png";
import figmaIcon from "@/assets/Icons/figma.png";
import axureIcon from "@/assets/Icons/axure.png";
import protopieIcon from "@/assets/Icons/protopie.png";
import sketchIcon from "@/assets/Icons/sketch.png";
import illustratorIcon from "@/assets/Icons/adobe-illustrator.png";
import photoshopIcon from "@/assets/Icons/adobe-photoshop.png";
import tailwindIcon from "@/assets/Icons/tailwind.svg";
import mudblazorIcon from "@/assets/Icons/mudblazor.png";
import shadcnIcon from "@/assets/Icons/shadcn.png";
import bootstrapIcon from "@/assets/Icons/bootstrap.svg";
import materialIcon from "@/assets/Icons/material-ui.png";
import angularIcon from "@/assets/Icons/angular.png";
import microsoftIcon from "@/assets/Icons/microsoft-365.png";
import confluenceIcon from "@/assets/Icons/confluence.png";
import jiraIcon from "@/assets/Icons/jira.png";
import azureIcon from "@/assets/Icons/azure.png";
import figmaAiIcon from "@/assets/Icons/figma-ai.png";
import lovableIcon from "@/assets/Icons/lovable.png";
import codexIcon from "@/assets/Icons/openai-codex.png";
import mazeIcon from "@/assets/Icons/maze.png";
import tobiiIcon from "@/assets/Icons/tobii.png";
import spssIcon from "@/assets/Icons/spss.png";
import viscomIcon from "@/assets/Icons/viscom.png";
import viscomMaskIcon from "@/assets/Icons/viscom-mask.svg";
import impleniaIcon from "@/assets/Icons/implenia.png";
import impleniaMaskIcon from "@/assets/Icons/implenia-mask.svg";
import abraxasIcon from "@/assets/Icons/abraxas.png";
import rmbIcon from "@/assets/Icons/rmb.png";
import peaxIcon from "@/assets/Icons/peax.png";
import swisscomIcon from "@/assets/Icons/swisscom.png";
import medicaIcon from "@/assets/Icons/medica.png";
import raiffeisenIcon from "@/assets/Icons/raiffeisen.png";
import stgallenIcon from "@/assets/Icons/stgallen.png";
import inforsIcon from "@/assets/Icons/infors.png";
import customsShieldIcon from "@/assets/Icons/customs-a.svg";
import customsCrossIcon from "@/assets/Icons/customs-b.svg";
import moreIcon from "@/assets/Icons/more.svg";

const methods = [
  "User Centered Design", "Prototyping", "AI-Augmented Workflows", "Usability-Test",
  "Design System", "Requirements Analysis", "Visual Design", "Design Thinking", "Shadowing",
  "Expert Review", "Focus Group", "In-depth Interviews", "Card Sorting", "Surveys",
  "Heuristic Evaluation", "Statistical Data Analysis",
];

type IconItem = { label: string; icon: StaticImageData; iconClass?: string; mask?: StaticImageData };

const toolGroups: { title: string; items: IconItem[] }[] = [
  { title: "Design", items: [
    { label: "Figma", icon: figmaIcon }, { label: "Axure RP", icon: axureIcon },
    { label: "ProtoPie", icon: protopieIcon }, { label: "Sketch", icon: sketchIcon },
    { label: "Adobe Illustrator", icon: illustratorIcon }, { label: "Adobe Photoshop", icon: photoshopIcon },
  ] },
  { title: "UI Technologies", items: [
    { label: "Tailwind CSS", icon: tailwindIcon }, { label: "MudBlazor", icon: mudblazorIcon },
    { label: "shadcn/ui", icon: shadcnIcon }, { label: "Bootstrap", icon: bootstrapIcon },
    { label: "Material UI", icon: materialIcon }, { label: "Angular MUI", icon: angularIcon },
  ] },
  { title: "Collaboration", items: [
    { label: "Microsoft 365", icon: microsoftIcon }, { label: "Confluence", icon: confluenceIcon },
    { label: "JIRA", icon: jiraIcon }, { label: "Azzure DevOps", icon: azureIcon },
  ] },
  { title: "AI", items: [
    { label: "Figma AI", icon: figmaAiIcon }, { label: "Lovable", icon: lovableIcon },
    { label: "OpenAI Codex", icon: codexIcon },
  ] },
  { title: "Research", items: [
    { label: "Maze", icon: mazeIcon }, { label: "Eyetracking", icon: tobiiIcon, iconClass: "tool-icon--wide" },
    { label: "Statistics", icon: spssIcon, iconClass: "tool-icon--wide" },
  ] },
];

const bbvMandates: IconItem[] = [
  { label: "Viscom Engineering AG", icon: viscomIcon, mask: viscomMaskIcon },
  { label: "Implenia AG", icon: impleniaIcon, mask: impleniaMaskIcon, iconClass: "mandate-icon--implenia" },
  { label: "Abraxas Informatik AG", icon: abraxasIcon, iconClass: "mandate-icon--abraxas" }, { label: "RMB Group AG", icon: rmbIcon },
  { label: "PEAX", icon: peaxIcon }, { label: "Swisscom AG", icon: swisscomIcon },
  { label: "Medica", icon: medicaIcon },
];

const instituteMandates: IconItem[] = [
  { label: "Raiffeisen Switzerland", icon: raiffeisenIcon },
  { label: "Tax Office St. Gallen", icon: stgallenIcon },
  { label: "Infors AG (HMI)", icon: inforsIcon },
  { label: "Franke Industry AG (HMI)  I  SECO  I  ETH Zurich  I  Mathys & Scheitlin AG  I  Deutsche Vermögensberatung  I  Jelmoli", icon: moreIcon },
];

function ToolRow({ item }: { item: IconItem }) {
  return <li><span className={`tool-icon${item.iconClass ? ` ${item.iconClass}` : ""}`}><Image src={item.icon} alt="" /></span><span>{item.label}</span></li>;
}

function MandateRow({ item }: { item: IconItem }) {
  return <li><span className={`mandate-icon${item.iconClass ? ` ${item.iconClass}` : ""}`}>{item.mask ? <span className="mandate-mask" style={{ maskImage: `url(${item.mask.src})` }}><Image src={item.icon} alt="" /></span> : <Image src={item.icon} alt="" />}</span><span>{item.label}</span></li>;
}

const work = [
  { title: "Industy", href: "/industrie", image: industryImage, alt: "Waste disposal and material tracking dashboard" },
  { title: "E-Commerce", href: "/ecommerce", image: ecommerceImage, alt: "E-commerce ordering flow" },
  { title: "HMI", href: "/hmi", image: hmiImage, alt: "Industrial HMI interface" },
];

export default function Home() {
  return (
    <main id="top">
      <SiteHeader />
      <section className="home-hero shell" aria-labelledby="home-title">
        <div className="home-hero__identity"><h1 id="home-title">Gerold Zbinden</h1><p>Senior UX Designer</p></div>
        <nav className="home-hero__navigation" aria-label="Portfolio sections">
          <a href="#know-how">Know how</a><a href="#my-work">My work</a><a href="#about-me">About me</a>
        </nav>
      </section>

      <section className="content-section shell" id="know-how" aria-labelledby="know-how-title">
        <h2 id="know-how-title">Know how</h2><h3>UX Methoden</h3>
        <div className="method-list" aria-label="UX Methoden">{methods.map((method) => <span key={method}>{method}</span>)}</div>
        <h3>Tools</h3>
        <div className="tool-groups">
          {toolGroups.map((group) => (
            <section key={group.title}><h4>{group.title}</h4><ul>{group.items.map((item) => <ToolRow item={item} key={item.label} />)}</ul></section>
          ))}
        </div>
      </section>

      <section className="content-section content-section--tinted" id="my-work" aria-labelledby="my-work-title">
        <div className="shell"><h2 id="my-work-title">My work</h2>
          <div className="work-grid">
            {work.map((item) => (
              <Link className="work-card" href={item.href} key={item.title}>
                <span className="work-card__image"><Image src={item.image} alt={item.alt} sizes="(max-width: 760px) 100vw, 33vw" /></span>
                <span className="work-card__title">{item.title}<span aria-hidden="true">↗</span></span>
              </Link>
            ))}
          </div>
          <div className="feature-grid">
            <Link className="feature-card feature-card--ai" href="/ai"><span className="feature-card__label">AI Augmented UX to Code</span><span>How I integrate AI into<br />my day-to-day UX workflow</span><span className="feature-card__arrow" aria-hidden="true">↗</span></Link>
            <a className="feature-card feature-card--kelpy kelpy-card--desktop" href="https://gerolds-jump-and-run.vercel.app/" target="_blank" rel="noopener noreferrer"><span className="feature-card__label">KELPY Case Study</span><span>An interactive journey<br />through the making of KELPY</span></a>
            <a className="feature-card feature-card--kelpy kelpy-card--mobile" href="https://gerolds-jump-and-run.vercel.app/"><span className="feature-card__label">KELPY Case Study</span><span>An interactive journey<br />through the making of KELPY</span></a>
          </div>
        </div>
      </section>

      <section className="content-section shell about-section" id="about-me" aria-labelledby="about-title">
        <div><h2 id="about-title">About me</h2>
          <p>For over 10 years, I have been working in the user-centered development of digital products across B2B, B2C and B2E environments, with experience in industrial software platforms, e-commerce, HMI, financial services and public-sector applications. As a Usability Consultant, I translate user research and business requirements into intuitive interaction concepts, scalable design systems, and evidence-based functional specifications, guided by international usability standards such as EN ISO 9241.</p>
          <address><a href="mailto:gerold.zbinden@gmail.com">gerold.zbinden@gmail.com</a><a href="tel:+41792073975">+41 79 207 39 75</a></address>
        </div>
        <div className="mandates">
          <div className="mandate-group"><h3>Mandates at bbv</h3><a href="https://bbv.ch/" target="_blank" rel="noreferrer">Software Services AG</a><ul className="mandate-list mandate-list--columns">{bbvMandates.map((item) => <MandateRow item={item} key={item.label} />)}<li><span className="mandate-icon mandate-icon--customs"><Image src={customsShieldIcon} alt="" /><Image src={customsCrossIcon} alt="" /></span><span>Customs Administration</span></li></ul></div>
          <div className="mandate-group"><h3>Mandates at the Institute for<br />Software Ergonomics &amp; Usability AG</h3><a href="https://www.usability.ch/" target="_blank" rel="noreferrer">Software Ergonomics &amp; Usability AG</a><ul className="mandate-list">{instituteMandates.map((item) => <MandateRow item={item} key={item.label} />)}</ul></div>
        </div>
      </section>
    </main>
  );
}
