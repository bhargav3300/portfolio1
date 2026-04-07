import { portfolio } from "@/data/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[color:color-mix(in_srgb,var(--background)_78%,transparent)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
        <a href="#top" className="min-w-0">
          <p className="text-sm font-medium uppercase tracking-[0.28em] text-[var(--accent)]">
            {portfolio.role}
          </p>
          <p className="truncate text-base font-semibold text-[var(--foreground)]">
            {portfolio.name}
          </p>
        </a>

        <div className="hidden items-center gap-6 lg:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--foreground)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>

        <div className="flex items-center gap-3 lg:hidden">
          <a
            href="#contact"
            className="rounded-full border border-[var(--border)] px-4 py-2 text-sm text-[var(--foreground)]"
          >
            Contact
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
