import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projectBySlug, projects } from "../../projects";
import "./project.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projectBySlug((await params).slug);
  return {
    title: project ? `${project.name} — Ismail Abelouas` : "Project — Ismail Abelouas",
    description: project?.overview,
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = projectBySlug((await params).slug);
  if (!project) notFound();

  const index = projects.findIndex((item) => item.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const image = project.image ?? project.preview;

  return (
    <main className="case">
      <header className="case-nav">
        <Link href="/" className="case-brand" aria-label="Ismail Abelouas, home">
          <span className="case-mark">IA</span>
          <span>Ismail Abelouas</span>
        </Link>
        <Link href="/#work" className="case-back">
          ← All work
        </Link>
      </header>

      <section className="case-hero">
        <span className="case-folio" aria-hidden="true">
          0{index + 1}
        </span>

        <div className="case-head">
          <p className="case-eyebrow">
            Selected work · {project.kind} · {project.year}
          </p>
          <h1>{project.name}</h1>
          <p className="case-overview">{project.overview}</p>

          <ul className="case-tags">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>

          {project.url && (
            <a className="case-cta" href={project.url} target="_blank" rel="noreferrer">
              Visit live site <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>

        <figure className="case-shot">
          <img src={image} alt={`${project.name} project preview`} loading="eager" decoding="async" />
        </figure>
      </section>

      <section className="case-details">
        <div className="case-details-head">
          <p className="case-eyebrow">The experience</p>
          <h2>
            Built for a clear
            <br />
            <em>next step.</em>
          </h2>
        </div>

        <div className="case-details-body">
          <p>
            A closer look at the parts that make the product work. When you are
            ready, the full live experience is one click away.
          </p>
          <ul>
            {project.highlights.map((item, itemIndex) => (
              <li key={item}>
                <span>0{itemIndex + 1}</span>
                {item}
              </li>
            ))}
          </ul>
          {project.url && (
            <a className="case-cta" href={project.url} target="_blank" rel="noreferrer">
              Explore the live project <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </section>

      <section className="case-next">
        <span className="case-next-label">Next project</span>
        <Link href={`/work/${next.slug}`} className="case-next-link">
          <h2>{next.name}</h2>
          <span aria-hidden="true">↗</span>
        </Link>
      </section>

      <footer className="case-footer">
        <span>© 2026 Ismail Abelouas</span>
        <Link href="/#contact">Start a project ↗</Link>
      </footer>
    </main>
  );
}