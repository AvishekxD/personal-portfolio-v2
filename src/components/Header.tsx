import { SITE } from "../data/portfolio";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-40 border-b border-line/70 bg-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[680px] items-center justify-between px-5 sm:px-6">
          <a
            href="#top"
            className="font-mono text-sm font-bold tracking-tight text-ink transition-opacity hover:opacity-75"
          >
            {SITE.handle}
          </a>

          <nav aria-label="Primary" className="flex items-center gap-4 sm:gap-5">
            <ul className="flex items-center gap-4 sm:gap-5 text-sm text-ink-secondary">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ThemeToggle />
          </nav>
        </div>
      </header>
    </>
  );
}
