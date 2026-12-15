import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";

import { getProject } from "@/lib/projects";
import { cn } from "@/lib/utils";

// Order in which the 16 reveal tiles fade away, in steps of 60ms.
const TILE_ORDER = [5, 0, 9, 3, 12, 7, 1, 10, 14, 4, 8, 2, 13, 6, 11, 15];

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const found = getProject(params.slug);
    if (!found) throw notFound();
    return found;
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.project.title} — James Theodorakopoulos`
      : "Project — James Theodorakopoulos";
    const description = loaderData?.project.summary ?? "A project by James Theodorakopoulos.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ProjectPage,
  notFoundComponent: ProjectNotFound,
  errorComponent: ProjectNotFound,
});

function ProjectNotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-4xl font-extrabold uppercase tracking-tighter">Project not found</h1>
      <Link to="/" className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground">
        Back to projects
      </Link>
    </main>
  );
}

function ProjectPage() {
  const { project, next } = Route.useLoaderData();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const open = openSlug === project.slug;

  return (
    <main
      key={project.slug}
      className="grid md:h-[calc(100dvh-72px)] md:grid-cols-2"
    >
      <section className="relative flex min-h-[80dvh] flex-col overflow-hidden bg-panel p-4 text-panel-foreground md:min-h-0 md:p-8">
        <div className="panel-wash absolute inset-0" aria-hidden="true">
          <img src={project.cover} alt="" className="h-full w-full scale-150 object-cover blur-3xl" />
          <div className="absolute inset-0 bg-panel/55" />
          <div className="panel-ribs absolute inset-0" />
        </div>

        <div className="relative flex items-start justify-between gap-4 text-sm font-medium uppercase">
          <Link to="/" className="hover:underline">
            (Projects) {project.category}
          </Link>
          <span className="opacity-80">{project.year}</span>
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto">
          <div className={cn("panel-lift", open && "is-open")} />

          <div>
          <h1 className="text-[15vw] font-extrabold uppercase leading-[0.9] tracking-[-0.05em] md:text-[6.5vw]">
            <span className="wipe">
              <span className="wipe-text">{project.title}</span>
            </span>
          </h1>
          <p className="mt-5 max-w-md text-xl uppercase leading-tight md:text-2xl">
            {project.summary}
          </p>

          <dl className="mt-8 space-y-2 text-sm uppercase">
            {project.details.map((d) => (
              <div key={d.label} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4 md:grid-cols-[12rem_minmax(0,1fr)]">
                <dt className="font-semibold">{d.label}:</dt>
                <dd className="opacity-80">{d.value}</dd>
              </div>
            ))}
          </dl>

          <div className={cn("more-info", open && "is-open")} aria-hidden={open ? undefined : true}>
            <div className="more-info-inner">
              <p
                id="project-more-info"
                className="more-info-copy mt-6 max-w-md rounded-2xl border border-panel-foreground/25 bg-panel/35 px-5 py-4 text-sm leading-relaxed"
              >
                {project.moreInfo}
              </p>
            </div>
          </div>
          </div>
        </div>

        <div className="relative mt-6 flex items-center justify-between gap-4">
          {open && project.link ? (
            <a
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              className="info-swap inline-flex rounded-full bg-panel-foreground px-8 py-3 text-base font-semibold text-panel transition-opacity hover:opacity-80"
            >
              {project.link.label}
            </a>
          ) : !open ? (
            <button
              type="button"
              aria-expanded={false}
              aria-controls="project-more-info"
              onClick={() => setOpenSlug(project.slug)}
              className="inline-flex rounded-full bg-panel-foreground px-8 py-3 text-base font-semibold text-panel transition-opacity hover:opacity-80"
            >
              More info
            </button>
          ) : (
            <span />
          )}
          <Link
            to="/projects/$slug"
            params={{ slug: next.slug }}
            className="inline-flex rounded-full bg-panel-foreground px-8 py-3 text-base font-semibold text-panel transition-opacity hover:opacity-80"
          >
            Next: {next.title}
          </Link>
        </div>
      </section>

      <section
        aria-label={`${project.title} pictures`}
        tabIndex={0}
        className="md:overflow-y-auto md:overscroll-contain"
      >
        <div className="relative h-[70dvh] md:h-full">
          <img
            src={project.cover}
            alt={`${project.title} cover`}
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 grid grid-cols-4 grid-rows-4" aria-hidden="true">
            {TILE_ORDER.map((step, i) => (
              <div
                key={i}
                className="tile bg-background"
                style={{ animationDelay: `${300 + step * 60}ms` }}
              />
            ))}
          </div>
          <p className="scroll-hint absolute bottom-4 right-4 hidden rounded-full bg-panel/70 px-4 py-1.5 text-xs font-semibold uppercase text-panel-foreground md:block">
            Scroll for more
          </p>
        </div>
        {project.gallery.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={`${project.title} picture ${i + 2}`}
            loading="lazy"
            width={1472}
            height={1104}
            className="block h-auto w-full"
          />
        ))}
      </section>
    </main>
  );
}
