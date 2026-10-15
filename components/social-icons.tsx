const socials = [
  { href: "https://github.com/Mijura", label: "GitHub" },
  {
    href: "https://www.linkedin.com/in/miodrag-vilotijevic",
    label: "LinkedIn",
  },
  { href: "https://x.com/Mijuraaa", label: "X" },
];

export function SocialIcons() {
  return (
    <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px] text-muted">
      {socials.map((social) => (
        <li key={social.href}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            {social.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
