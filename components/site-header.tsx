import Link from "next/link";

const links = [
  { href: "/agent-glossary", label: "Agent Glossary" },
  { href: "/a-pattern-language-for-ai-agents", label: "Patterns" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About us" },
];

export function SiteHeader() {
  return (
    <header className="flex items-baseline justify-between gap-6">
      <Link
        href="/"
        className="font-mono text-[11px] tracking-[0.22em] text-muted uppercase"
      >
        MV
      </Link>
      <nav className="flex flex-wrap justify-end gap-x-5 gap-y-1 text-[16px] text-muted">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-ink">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
