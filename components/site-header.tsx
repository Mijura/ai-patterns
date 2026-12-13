import Link from "next/link";

const links = [
  { href: "/agent-glossary", label: "Agent Glossary" },
  { href: "/patterns", label: "Pattern Language for Agentic Systems" },
  { href: "/#blog", label: "Blog" },
  { href: "/#books", label: "Books" },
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
      <nav className="flex flex-wrap justify-end gap-x-5 gap-y-1 text-[13px] text-muted">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="hover:text-ink">
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
