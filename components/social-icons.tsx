import type { Author } from "@/lib/authors";

export function SocialIcons({ author }: { author: Author }) {
  const socials = [
    { href: `https://github.com/${author.github}`, label: "GitHub" },
    { href: author.linkedin, label: "LinkedIn" },
    { href: author.url, label: "X" },
  ];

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
