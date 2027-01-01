import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import heroImage from "@/assets/Landingpage/Hero_Gerold_Zbinden.png";
import legoImage from "@/assets/Landingpage/Hero_Lego_Gerold.png";
import mobileLegoImage from "@/assets/Landingpage/mobile-figure.png";
import portraitImage from "@/assets/Landingpage/Foto_Gerold_Zbinden.png";
import mobileKelpyImage from "@/assets/Landingpage/kelpy-mobile.svg";
import kelpyImage from "@/assets/Landingpage/kelpy-desktop.svg";
import industryImage from "@/assets/Landingpage/industry.svg";
import ecommerceImage from "@/assets/Landingpage/ecommerce.svg";
import hmiImage from "@/assets/Landingpage/hmi.svg";
import nightImage from "@/assets/Landingpage/night.png";
import nightMobileImage from "@/assets/Landingpage/night-mobile.png";
import personIcon from "@/assets/Landingpage/person.svg";
import figmaIcon from "@/assets/Icons/figma.svg";
import axureIcon from "@/assets/Icons/axure.svg";
import protopieIcon from "@/assets/Icons/protopie.svg";
import sketchIcon from "@/assets/Icons/sketch.svg";
import illustratorIcon from "@/assets/Icons/adobe-illustrator.svg";
import photoshopIcon from "@/assets/Icons/adobe-photoshop.svg";
import tailwindIcon from "@/assets/Icons/tailwind.svg";
import mudblazorIcon from "@/assets/Icons/mudblazor.svg";
import shadcnIcon from "@/assets/Icons/shadcn.svg";
import bootstrapIcon from "@/assets/Icons/bootstrap.svg";
import materialIcon from "@/assets/Icons/material-ui.svg";
import angularIcon from "@/assets/Icons/angular.svg";
import microsoftIcon from "@/assets/Icons/microsoft-365.svg";
import confluenceIcon from "@/assets/Icons/confluence.svg";
import jiraIcon from "@/assets/Icons/jira.svg";
import azureIcon from "@/assets/Icons/azure.svg";
import figmaAiIcon from "@/assets/Icons/figma-ai.svg";
import lovableIcon from "@/assets/Icons/lovable.svg";
import codexIcon from "@/assets/Icons/openai-codex.svg";
import mazeIcon from "@/assets/Icons/maze.svg";
import tobiiIcon from "@/assets/Icons/tobii.svg";
import spssIcon from "@/assets/Icons/spss.svg";
import viscomIcon from "@/assets/Icons/viscom.svg";
import impleniaIcon from "@/assets/Icons/implenia.svg";
import abraxasIcon from "@/assets/Icons/abraxas.svg";
import rmbIcon from "@/assets/Icons/rmb.svg";
import peaxIcon from "@/assets/Icons/peax.svg";
import swisscomIcon from "@/assets/Icons/swisscom.svg";
import medicaIcon from "@/assets/Icons/medica.svg";
import raiffeisenIcon from "@/assets/Icons/raiffeisen.svg";
import stgallenIcon from "@/assets/Icons/stgallen.svg";
import inforsIcon from "@/assets/Icons/infors.svg";
import customsShieldIcon from "@/assets/Icons/customs-a.svg";
import customsCrossIcon from "@/assets/Icons/customs-b.svg";
import moreIcon from "@/assets/Icons/more.svg";

const methods = [
  "User Centered Design", "Prototyping", "AI-Augmented Workflows", "Usability-Test",
  "Design System", "Requirements Analysis", "Visual Design", "Design Thinking", "Shadowing",
  "Expert Review", "Focus Group", "In-depth Interviews", "Card Sorting", "Surveys",
  "Heuristic Evaluation", "Statistical Data Analysis",
];

type IconItem = { label: string; mobileLabel?: string; icon: StaticImageData; iconClass?: string; overlay?: StaticImageData };

const toolGroups: { title: string; items: IconItem[] }[] = [
  { title: "Design", items: [
    { label: "Figma", icon: figmaIcon }, { label: "Axure RP", icon: axureIcon },
    { label: "ProtoPie", icon: protopieIcon }, { label: "Sketch", icon: sketchIcon },
    { label: "Adobe Illustrator", mobileLabel: "Illustrator", icon: illustratorIcon }, { label: "Adobe Photoshop", mobileLabel: "Photoshop", icon: photoshopIcon },
  ] },
  { title: "UI Technologies", items: [
    { label: "Tailwind CSS", icon: tailwindIcon }, { label: "MudBlazor", icon: mudblazorIcon },
    { label: "shadcn/ui", icon: shadcnIcon, iconClass: "tool-icon--rounded" }, { label: "Bootstrap", icon: bootstrapIcon },
    { label: "Material UI", icon: materialIcon }, { label: "Angular Material", mobileLabel: "Angular Mat", icon: angularIcon },
  ] },
  { title: "Collaboration", items: [
    { label: "Microsoft 365", icon: microsoftIcon }, { label: "Confluence", icon: confluenceIcon },
    { label: "JIRA", icon: jiraIcon }, { label: "Azure DevOps", icon: azureIcon },
  ] },
  { title: "AI", items: [
    { label: "Figma AI", icon: figmaAiIcon, iconClass: "tool-icon--figma-ai" }, { label: "Lovable", icon: lovableIcon },
    { label: "OpenAI Codex", icon: codexIcon },
  ] },
  { title: "Research", items: [
    { label: "Maze", icon: mazeIcon, iconClass: "tool-icon--rounded tool-icon--maze" }, { label: "Eyetracking", icon: tobiiIcon },
    { label: "Statistics", icon: spssIcon },
  ] },
];

const bbvMandates: IconItem[] = [
  { label: "Viscom Engineering AG", icon: viscomIcon },
  { label: "Implenia AG", icon: impleniaIcon },
  { label: "Abraxas Informatik AG", icon: abraxasIcon }, { label: "RMB Group AG", icon: rmbIcon },
  { label: "PEAX", icon: peaxIcon }, { label: "Swisscom AG", icon: swisscomIcon },
  { label: "Medica", icon: medicaIcon },
  { label: "Customs Administration", icon: customsShieldIcon, overlay: customsCrossIcon, iconClass: "mandate-icon--customs" },
];

const instituteMandates: IconItem[] = [
  { label: "Raiffeisen Schweiz", icon: raiffeisenIcon },
  { label: "Tax Office St. Gallen", icon: stgallenIcon },
  { label: "Infors HT (HMI)", icon: inforsIcon },
  { label: "Franke Industry AG (HMI)  I  SECO  I  ETH Zurich  I  Mathys & Scheitlin AG  I  Deutsche Vermögensberatung  I  Jelmoli", mobileLabel: "Franke Industrie AG (HMI)  I  SECO  I  ETH Zurich  I  Mathys & Scheitlin AG  I  Deutsche Vermögensberatung  I  Jelmoli", icon: moreIcon, iconClass: "mandate-icon--more" },
];

function IconRow({ item, kind }: { item: IconItem; kind: "tool" | "mandate" }) {
  return (
    <li className={`icon-row icon-row--${kind}`}>
      <span className={`${kind}-icon${item.iconClass ? ` ${item.iconClass}` : ""}`}>
        <span className="icon-art">
          <Image src={item.icon} alt="" />
          {item.overlay && <Image src={item.overlay} alt="" />}
        </span>
      </span>
      <span className="icon-row__label">
        {item.mobileLabel ? <><span className="desktop-only">{item.label}</span><span className="mobile-only">{item.mobileLabel}</span></> : item.label}
      </span>
    </li>
  );
}
const work = [
  { title: "Industry", href: "/industrie", image: industryImage, alt: "Industrial planning interface" },
  { title: "E-Commerce", href: "/ecommerce", image: ecommerceImage, alt: "E-commerce size selection" },
  { title: "HMI", href: "/hmi", image: hmiImage, alt: "HMI parameter controls" },
];

export default function Home() {
  return (
    <main id="top">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-hero__header shell">
          <div className="home-hero__identity"><h1 id="home-title">Gerold Zbinden</h1><p>Senior UX Designer</p></div>
          <ThemeToggle />
        </div>
        <div className="home-hero__media">
          <div className="home-hero__scene" aria-hidden="true">
            <Image className="home-hero__background" src={heroImage} alt="" fill priority sizes="(max-width: 1280px) 100vw, 1280px" />
            <picture className="home-hero__figure">
              <source media="(max-width: 620px)" srcSet={mobileLegoImage.src} />
              <Image className="home-hero__lego" src={legoImage} alt="" priority sizes="32vw" />
            </picture>
            <span className="home-hero__art home-hero__art--know" />
            <span className="home-hero__art home-hero__art--work" />
          </div>
          <div className="home-hero__scene home-hero__scene--night" aria-hidden="true">
            <picture>
              <source media="(max-width: 620px)" srcSet={nightMobileImage.src} />
              <Image className="home-hero__background" src={nightImage} alt="" fill unoptimized />
            </picture>
            <span className="home-hero__art home-hero__art--know" />
            <span className="home-hero__art home-hero__art--work" />
          </div>
          <nav className="home-hero__navigation" aria-label="Portfolio sections">
            <a className="home-hero__link home-hero__link--know" href="#know-how"><span>Know how</span></a>
            <a className="home-hero__link home-hero__link--work" href="#my-work"><span>My work</span></a>
            <a className="home-hero__link home-hero__link--about" href="#about-me"><span>About me</span></a>
          </nav>
        </div>
      </section>

      <section className="content-section shell" id="know-how" aria-labelledby="know-how-title">
        <h2 id="know-how-title">Know how</h2><h3>UX Skills</h3>
        <div className="method-list" aria-label="UX Skills">{methods.map((method) => <span key={method}>{method}</span>)}</div>
        <h3>Tools</h3>
        <div className="tool-groups">
          <h4 className="mobile-only">Design &amp; UI Technologies</h4>
          <h4 className="mobile-only">AI &amp; Research</h4>
          {toolGroups.map((group) => (
            <section key={group.title} className={group.title === "Collaboration" ? "collaboration" : undefined}><h4>{group.title}</h4><ul>{group.items.map((item) => <IconRow kind="tool" item={item} key={item.label} />)}</ul></section>
          ))}
        </div>
      </section>

      <section className="content-section" id="my-work" aria-labelledby="my-work-title">
        <div className="shell"><h2 id="my-work-title">My work</h2>
          <div className="work-grid">
            {work.map((item) => (
              <Link className="work-card" href={item.href} key={item.title}>
                <span className="work-card__title">{item.title}</span>
                <span className="work-card__image"><Image src={item.image} alt={item.alt}  /></span>
              </Link>
            ))}
          </div>
          <div className="feature-grid">
            <Link className="feature-card feature-card--ai" href="/ai"><span className="feature-card__label">AI Augmented UX to Code</span><span className="feature-card__body">How I integrate AI<span className="desktop-only"> into</span><br /><span className="mobile-only">into </span>my day-to-day UX workflow</span><span className="feature-card__icons" aria-hidden="true"><span /><span /></span></Link>
            <a className="feature-card feature-card--kelpy kelpy-card--desktop" href="https://gerolds-jump-and-run.vercel.app/" target="_blank" rel="noopener noreferrer"><span className="feature-card__label">KELPY Case Study</span><span className="feature-card__kelpy-art"><Image src={kelpyImage} alt="A pixel-art landscape from KELPY" unoptimized /></span><span className="feature-card__body">An interactive journey<br />through the making of KELPY</span></a>
            <a className="feature-card feature-card--kelpy kelpy-card--mobile" href="https://gerolds-jump-and-run.vercel.app/"><span className="feature-card__label">KELPY Case Study</span><span className="feature-card__kelpy-art"><Image src={mobileKelpyImage} alt="A pixel-art landscape from KELPY" unoptimized /></span><span className="feature-card__body">An interactive journey<br />through the making of KELPY</span></a>
          </div>
        </div>
      </section>

      <section className="content-section shell about-section" id="about-me" aria-labelledby="about-title">
        <h2 id="about-title">About me</h2>
        <div className="about-section__intro">
          <div className="about-section__copy">
            <p>For over 10 years, I have been working in the user-centered development of digital products across B2B, B2C and B2E environments, with experience in industrial software platforms, e-commerce, HMI, financial services and public-sector applications. As a Usability Consultant, I translate user research and business requirements into intuitive interaction concepts, scalable design systems, and evidence-based functional specifications, guided by international usability standards such as EN ISO 9241.</p>
          </div>
          <address>
            <Image className="contact-icon" src={personIcon} alt="" />
            <a href="mailto:gerold.zbinden@gmail.com">gerold.zbinden@gmail.com</a>
            <a href="tel:+41792073975">+41 79 207 39 75</a>
          </address>
          <Image className="about-section__portrait" src={portraitImage} alt="Portrait of Gerold Zbinden" sizes="(max-width: 620px) 202px, 205px" />
        </div>
        <div className="mandates">
          <div className="mandate-group"><h3>Mandates at bbv</h3><a href="https://bbv.ch/" target="_blank" rel="noreferrer">Software Services AG</a><ul className="mandate-list mandate-list--columns">{bbvMandates.map((item) => <IconRow kind="mandate" item={item} key={item.label} />)}</ul></div>
          <div className="mandate-group"><h3>Mandates at the Institute for</h3><a href="https://www.usability.ch/" target="_blank" rel="noreferrer">Software Ergonomics<span className="desktop-only"> &amp;</span><span className="mobile-only">,</span> Usability AG</a><ul className="mandate-list">{instituteMandates.map((item) => <IconRow kind="mandate" item={item} key={item.label} />)}</ul></div>
        </div>
      </section>
    </main>
  );
}
