const links = [
  { href: "https://jigjoy.ai", label: "JigJoy" },
  { href: "https://jigjoy.ai/under-the-hood", label: "Under the Hood" },
  { href: "https://github.com/Mijura", label: "GitHub" },
  { href: "https://www.linkedin.com/in/miodrag-vilotijevic", label: "LinkedIn" },
  { href: "https://x.com/Mijuraaa", label: "X" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-6 text-[13px] text-muted">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-ink"
        >
          {link.label}
        </a>
      ))}
    </footer>
  );
}
