import Image from "next/image";
import type { Book } from "@/data/books";

export function BookCard({ book }: { book: Book }) {
  return (
    <a
      href={book.url}
      target="_blank"
      rel="noopener noreferrer"
      className="card-link group"
    >
      <div className="flex items-stretch gap-4">
        <div className="relative aspect-[2/3] w-[52px] shrink-0 overflow-hidden rounded-[8px] bg-paper ring-1 ring-line transition group-hover:ring-[#4d4d57] sm:w-14">
          <Image
            src={book.cover}
            alt=""
            fill
            sizes="56px"
            className="object-cover object-top transition duration-500 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-[17px] leading-snug tracking-tight text-muted">
              {book.title}
            </h3>
            <span className="card-arrow mt-1 shrink-0 font-mono text-[11px] text-muted">
              ↗
            </span>
          </div>
          <p className="mt-2 font-mono text-[11px] text-muted">{book.author}</p>
        </div>
      </div>
    </a>
  );
}
