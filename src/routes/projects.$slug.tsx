import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  type MouseEvent,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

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
      <Link
        to="/"
        className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
      >
        Back to projects
      </Link>
    </main>
  );
}

/**
 * Project title that always stays on one line. It starts at the normal big size
 * and shrinks (never grows past it) until the whole title fits the panel width.
 */
function FitTitle({ text }: { text: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const wipeRef = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const heading = headingRef.current;
    const wipe = wipeRef.current;
    if (!heading || !wipe) return;

    const fit = () => {
      // Same sizes the old classes used: 15vw on mobile, 6.5vw from md up.
      const isDesktop = window.matchMedia("(min-width: 768px)").matches;
      const maxSize = window.innerWidth * (isDesktop ? 0.065 : 0.15);
      heading.style.fontSize = `${maxSize}px`;

      const available = heading.clientWidth;
      const needed = wipe.getBoundingClientRect().width;
      if (available > 0 && needed > available) {
        // Letter spacing is in em, so text width scales linearly with font size.
        heading.style.fontSize = `${Math.floor((maxSize * available) / needed - 0.5)}px`;
      }
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(heading);
    void document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  }, [text]);

  return (
    <h1
      ref={headingRef}
      className="shrink-0 whitespace-nowrap text-[15vw] font-extrabold uppercase leading-[0.9] tracking-[-0.05em] md:text-[6.5vw]"
    >
      <span ref={wipeRef} className="wipe">
        <span className="wipe-text">{text}</span>
      </span>
    </h1>
  );
}

/**
 * Runs `fit` now, after fonts load, and whenever the element's width changes
 * (window resize, rotating a phone). `fit` must reset and re-measure by itself.
 */
function useRefit(
  ref: RefObject<HTMLElement | null>,
  fit: (el: HTMLElement) => void,
  deps: unknown[],
) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let lastWidth = -1;
    const run = () => {
      lastWidth = el.clientWidth;
      fit(el);
    };
    run();
    const observer = new ResizeObserver(() => {
      if (el.clientWidth !== lastWidth) run();
    });
    observer.observe(el);
    void document.fonts?.ready.then(run);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

const MIN_FONT_SIZE = 14;

/**
 * Project summary: 75% of the panel width (full width on phones), at most 5
 * lines. If the text needs more, the font size steps down until it fits.
 */
const SUMMARY_MAX_LINES = 5;

function FitSummary({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useRefit(
    ref,
    (el) => {
      el.style.fontSize = ""; // back to the normal size from the classes
      let size = parseFloat(getComputedStyle(el).fontSize);
      const tooTall = () => {
        const lineHeight = parseFloat(getComputedStyle(el).lineHeight);
        return el.getBoundingClientRect().height > lineHeight * SUMMARY_MAX_LINES + 1;
      };
      while (tooTall() && size > MIN_FONT_SIZE) {
        size -= 0.5;
        el.style.fontSize = `${size}px`;
      }
    },
    [text],
  );

  return (
    <p
      ref={ref}
      className="mt-5 w-full shrink-0 text-xl uppercase leading-tight md:w-3/4 md:text-2xl"
    >
      {text}
    </p>
  );
}

/**
 * Project details: 50% of the panel width (full width on phones). The size
 * follows the window, and shrinks further until every row fits on one line.
 */
function FitDetails({ details }: { details: { label: string; value: string }[] }) {
  const ref = useRef<HTMLDListElement>(null);

  useRefit(
    ref,
    (el) => {
      el.style.fontSize = ""; // back to the window-based size from the classes
      let size = parseFloat(getComputedStyle(el).fontSize);
      const overflows = () =>
        Array.from(el.querySelectorAll("dt, dd")).some(
          (cell) => cell.scrollWidth > cell.clientWidth + 1,
        );
      while (overflows() && size > MIN_FONT_SIZE) {
        size -= 0.5;
        el.style.fontSize = `${size}px`;
      }
    },
    [details],
  );

  return (
    <dl
      ref={ref}
      className="mt-8 grid w-full shrink-0 grid-cols-[minmax(7em,max-content)_minmax(0,1fr)] gap-x-[1.5em] gap-y-[0.6em] whitespace-nowrap text-[length:clamp(0.75rem,3.4vw,1rem)] uppercase md:w-1/2 md:text-[length:clamp(0.75rem,1vw,2rem)]"
    >
      {details.map((d) => (
        <div key={d.label} className="contents">
          <dt className="font-semibold">{d.label}:</dt>
          <dd className="min-w-0 opacity-80">{d.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Splits "more info" text at line breaks so each piece becomes its own paragraph. */
function toParagraphs(text: string) {
  return text
    .split(/\r?\n/)
    .map((part) => part.trim())
    .filter(Boolean);
}

function ProjectPage() {
  const { project, next } = Route.useLoaderData();
  const [openSlug, setOpenSlug] = useState<string | null>(null);
  const open = openSlug === project.slug;

  // Leaving a project (Next, browser back/forward, any link) closes its "more info",
  // so coming back to it later always starts closed.
  useEffect(() => () => setOpenSlug(null), [project.slug]);

  // The "more info" box keeps one stable height while it opens: the most room the
  // panel will have for it once everything else is in place. The open animation then
  // only clips it, so a scrollbar shows only if the text really is too long for the box.
  const panelBodyRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [boxMaxHeight, setBoxMaxHeight] = useState<number | null>(null);

  useLayoutEffect(() => {
    const body = panelBodyRef.current;
    const content = contentRef.current;
    const box = boxRef.current;
    if (!body || !content || !box) return;

    const measure = () => {
      // On phones the panel grows with its content, and a CSS cap on the box applies instead.
      if (!window.matchMedia("(min-width: 768px)").matches) {
        setBoxMaxHeight(null);
        return;
      }
      let used = parseFloat(getComputedStyle(box).marginTop);
      for (const child of Array.from(content.children)) {
        if (child.contains(box)) continue;
        const style = getComputedStyle(child);
        used += (child as HTMLElement).offsetHeight;
        used += parseFloat(style.marginTop) + parseFloat(style.marginBottom);
      }
      setBoxMaxHeight(Math.max(Math.floor(body.clientHeight - used), 96));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(body);
    for (const child of Array.from(content.children)) observer.observe(child);
    void document.fonts?.ready.then(measure);
    return () => observer.disconnect();
  }, [project.slug]);

  // Clicking anywhere on the box closes it, except on its scrollbar or while selecting text.
  const closeFromBox = (e: MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget;
    const rect = box.getBoundingClientRect();
    if (e.clientX > rect.left + box.clientLeft + box.clientWidth) return;
    if (window.getSelection()?.toString()) return;
    setOpenSlug(null);
  };

  return (
    <main key={project.slug} className="grid md:h-[calc(100dvh-72px)] md:grid-cols-2">
      <section className="relative flex min-h-[80dvh] flex-col overflow-hidden bg-panel p-4 text-panel-foreground md:min-h-0 md:p-8">
        <div className="panel-wash absolute inset-0" aria-hidden="true">
          <img
            src={project.cover}
            alt=""
            className="h-full w-full scale-150 object-cover blur-3xl"
          />
          <div className="absolute inset-0 bg-panel/55" />
          <div className="panel-ribs absolute inset-0" />
        </div>

        <div className="relative flex items-start justify-between gap-4 text-sm font-medium uppercase">
          <Link to="/" className="hover:underline">
            (Projects) {project.category}
          </Link>
          <span className="opacity-80">{project.year}</span>
        </div>

        <div ref={panelBodyRef} className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
          <div className={cn("panel-lift", open && "is-open")} />

          <div ref={contentRef} className="flex min-h-0 flex-col">
            <FitTitle text={project.title} />
            <FitSummary text={project.summary} />

            <FitDetails details={project.details} />

            <div
              className={cn("more-info", open && "is-open")}
              aria-hidden={open ? undefined : true}
            >
              <div className="more-info-inner">
                {/* Full panel width, fixed font size, scrolls inside its own box. */}
                <div
                  ref={boxRef}
                  role="button"
                  id="project-more-info"
                  tabIndex={open ? 0 : -1}
                  inert={!open}
                  title="Click to close"
                  onClick={closeFromBox}
                  style={boxMaxHeight ? { maxHeight: boxMaxHeight } : undefined}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setOpenSlug(null);
                    }
                  }}
                  className="more-info-copy more-info-scroll mt-6 shrink-0 max-h-[45dvh] w-full min-h-0 max-w-full cursor-pointer overflow-y-auto overscroll-contain rounded-2xl border border-panel-foreground/25 bg-panel/35 px-5 py-4 text-left text-sm leading-relaxed transition-colors hover:bg-panel/50 focus-visible:outline-2 focus-visible:outline-panel-foreground md:max-h-none"
                >
                  {toParagraphs(project.moreInfo).map((paragraph, i) => (
                    <p key={i} className={i > 0 ? "mt-[1em]" : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>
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
          <div
            className="pointer-events-none absolute inset-0 grid grid-cols-4 grid-rows-4"
            aria-hidden="true"
          >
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