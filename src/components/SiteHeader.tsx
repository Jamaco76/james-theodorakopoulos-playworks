import { Link } from "@tanstack/react-router";

export const SITE_NAME = "James Theodorakopoulos";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 grid h-16 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 bg-background px-4 md:h-[72px] md:grid-cols-[1fr_auto_1fr] md:px-8">
      <Link
        to="/"
        className="truncate text-base font-extrabold uppercase tracking-tighter md:text-lg"
      >
        {SITE_NAME}
      </Link>
      <nav className="hidden items-center gap-9 text-sm font-medium uppercase md:flex">
        <Link to="/" activeOptions={{ exact: true }} className="nav-link">
          Projects
        </Link>
        <Link to="/about" className="nav-link">
          About
        </Link>
      </nav>
      <div className="flex items-center justify-end gap-4">
        <Link to="/about" className="text-sm font-medium uppercase md:hidden">
          About
        </Link>
        <Link
          to="/about"
          hash="contact"
          className="shrink-0 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-80"
        >
          Contact
        </Link>
      </div>
    </header>
  );
}
