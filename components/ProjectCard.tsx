import Image, { type StaticImageData } from "next/image";

type ProjectCardProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  href: string;
  featured?: boolean;
};

export function ProjectCard({ eyebrow, title, description, image, imageAlt, href, featured = false }: ProjectCardProps) {
  return (
    <article className={`project-card${featured ? " project-card--featured" : ""}`}>
      <a href={href} className="project-card__media" aria-label={`View ${title} case study`}>
        <Image src={image} alt={imageAlt} sizes={featured ? "(max-width: 800px) 100vw, 65vw" : "(max-width: 800px) 100vw, 50vw"} priority={featured} />
        <span className="project-card__arrow" aria-hidden="true">↗</span>
      </a>
      <div className="project-card__copy"><p className="eyebrow">{eyebrow}</p><h3><a href={href}>{title}</a></h3><p>{description}</p></div>
    </article>
  );
}

