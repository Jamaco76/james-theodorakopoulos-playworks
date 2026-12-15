import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — James Theodorakopoulos" },
      {
        name: "description",
        content: "About James Theodorakopoulos, maker of games and interactive installations.",
      },
      { property: "og:title", content: "About — James Theodorakopoulos" },
      {
        property: "og:description",
        content: "About James Theodorakopoulos, maker of games and interactive installations.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="px-4 pb-16 md:px-8">
      <h1 className="pt-2 text-[22vw] font-extrabold uppercase leading-[0.85] tracking-[-0.06em] md:text-[11vw]">
        About
      </h1>
      <div className="mt-10 grid gap-10 md:grid-cols-2">
        <p className="max-w-xl text-2xl leading-tight md:text-3xl">
          James Theodorakopoulos makes video games, interactive games and installations.
        </p>
        <div id="contact" className="scroll-mt-24 space-y-2 text-sm uppercase">
          <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4">
            <span className="font-semibold">Email:</span>
            <span className="text-muted-foreground">[your email here]</span>
          </div>
          <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-4">
            <span className="font-semibold">Based in:</span>
            <span className="text-muted-foreground">[your city here]</span>
          </div>
          <Link
            to="/"
            className="mt-6! inline-flex rounded-full bg-primary px-6 py-2.5 text-sm font-semibold normal-case text-primary-foreground transition-opacity hover:opacity-80"
          >
            See the projects
          </Link>
        </div>
      </div>
    </main>
  );
}
