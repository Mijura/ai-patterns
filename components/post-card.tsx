import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/data/posts";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function PostCard({
  post,
  sizes,
  className = "",
}: {
  post: Post;
  sizes: string;
  className?: string;
}) {
  return (
    <Link href={post.href} className={`card-link group ${className}`}>
      <div className="relative aspect-[1200/630] w-full overflow-hidden rounded-[8px] bg-paper ring-1 ring-line transition group-hover:ring-[#4d4d57]">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes={sizes}
          className="object-cover transition duration-500 ease-out group-hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <h3 className="text-[17px] leading-snug tracking-tight text-muted">
          {post.title}
        </h3>
        <span className="card-arrow mt-1 shrink-0 font-mono text-[11px] text-muted">
          →
        </span>
      </div>
      <p className="mt-2 font-mono text-[11px] text-muted">
        {formatDate(post.publishedAt)}
      </p>
    </Link>
  );
}
