import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";

import { projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Projects — James Theodorakopoulos" },
      {
        name: "description",
        content:
          "Video games, interactive games and installations by James Theodorakopoulos.",
      },
      { property: "og:title", content: "Projects — James Theodorakopoulos" },
      {
        property: "og:description",
        content:
          "Video games, interactive games and installations by James Theodorakopoulos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [active, setActive] = useState(0);

  return (
    <main className="flex min-h-[calc(100dvh-4rem)] flex-col px-4 pb-0 md:h-[calc(100dvh-72px)] md:min-h-[640px] md:px-8">
      <div className="flex flex-col gap-4 pb-6 pt-2 md:flex-row md:items-center md:justify-between md:pb-8">
        <h1 className="text-[14vw] font-extrabold uppercase leading-[0.85] tracking-[-0.06em] md:text-[6.5vw]">
          Projects
        </h1>
        <p className="max-w-sm text-base leading-snug text-muted-foreground md:pt-6">
          Video games, interactive games and installations designed and built by James. Pick
          one to see how it was made.
        </p>
      </div>

      <div className="flex min-h-0 flex-1 flex-col md:flex-row">
        {projects.map((project, i) => {
          const isActive = i === active;
          return (
            <Link
              key={project.slug}
              to="/projects/$slug"
              params={{ slug: project.slug }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-label={`${project.title}, ${project.category}`}
              className={cn(
                "slice group relative block h-44 min-w-0 overflow-hidden outline-hidden md:h-auto",
                isActive ? "md:flex-[4]" : "md:flex-1",
              )}
            >
              <img
                src={project.cover}
                alt=""
                loading="eager"
                fetchPriority={i === 0 ? "high" : "auto"}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div
                className={cn(
                  "absolute inset-x-0 bottom-0 bg-linear-to-t from-panel/80 to-transparent px-4 pb-3 pt-16 text-panel-foreground transition-opacity duration-500",
                  isActive ? "md:opacity-100 md:delay-200" : "md:opacity-0",
                )}
              >
                <p className="whitespace-nowrap text-sm font-bold uppercase leading-tight">
                  {project.title}
                </p>
                <p className="whitespace-nowrap text-sm uppercase leading-tight opacity-80">
                  {project.category}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
