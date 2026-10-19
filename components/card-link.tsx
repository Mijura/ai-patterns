import Link from "next/link";

type CardLinkProps = {
  href: string;
  title: string;
  meta?: string;
  external?: boolean;
  children?: React.ReactNode;
};

export function CardLink({
  href,
  title,
  meta,
  external = false,
  children,
}: CardLinkProps) {
  const content = (
    <>
      <div className="flex items-start justify-between gap-6">
        <h3 className="text-[17px] leading-snug tracking-tight text-muted">
          {title}
        </h3>
        <span className="card-arrow mt-1 shrink-0 font-mono text-[11px] text-muted">
          {external ? "↗" : "→"}
        </span>
      </div>
      {meta ? (
        <p className="mt-2 font-mono text-[11px] text-muted">{meta}</p>
      ) : null}
      {children ? (
        <div className="mt-3 text-[14px] leading-relaxed text-muted">
          {children}
        </div>
      ) : null}
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="card-link"
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className="card-link">
      {content}
    </Link>
  );
}
