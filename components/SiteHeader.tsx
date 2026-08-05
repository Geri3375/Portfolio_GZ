import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="site-name" href="/">Gerold Zbinden</Link>
      <nav aria-label="Main navigation"><Link href="/#know-how">Know how</Link><Link href="/#my-work">My work</Link><Link href="/#about-me">About me</Link></nav>
      <ThemeToggle />
    </header>
  );
}
