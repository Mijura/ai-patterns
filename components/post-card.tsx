import Image from "next/image";
import Link from "next/link";
import type { Post } from "@/data/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={post.href}
      className="group block overflow-hidden rounded-md bg-paper ring-1 ring-black/10 transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-24px_rgba(26,25,22,0.45)] hover:ring-black/20"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-ink">
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes="(min-width: 1024px) 640px, 100vw"
          className="object-cover object-[center_20%] transition duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <h3 className="font-serif text-2xl leading-tight tracking-tight text-paper sm:text-[1.75rem]">
            {post.title}
          </h3>
          <p className="mt-3 text-xs tracking-wide text-paper/70 transition group-hover:text-paper">
            Read →
          </p>
        </div>
      </div>
    </Link>
  );
}
