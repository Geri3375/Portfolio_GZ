import Link from "next/link";

export function StudyHeading({ title }: { title: string }) {
  return (
    <header className="study-heading">
      <Link href="/#my-work" aria-label="Back to My work" className="study-back" />
      <h1>{title}</h1>
    </header>
  );
}
