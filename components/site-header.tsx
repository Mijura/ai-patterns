import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="flex items-baseline justify-between gap-6">
      <Link href="/" className="text-sm tracking-wide text-muted">
        MV
      </Link>
      <nav className="flex gap-6 text-sm text-muted">
        <Link href="/#community" className="hover:text-ink">
          Community
        </Link>
        <Link href="/#books" className="hover:text-ink">
          Books
        </Link>
        <Link href="/#writing" className="hover:text-ink">
          Writing
        </Link>
      </nav>
    </header>
  );
}
