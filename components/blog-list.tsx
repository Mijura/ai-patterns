"use client";

import { useState } from "react";
import { Pagination } from "@/components/pagination";
import { PostCard } from "@/components/post-card";
import type { Post } from "@/data/posts";

const POSTS_PER_PAGE = 4;

export function BlogList({ posts }: { posts: Post[] }) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE));
  const start = (page - 1) * POSTS_PER_PAGE;
  const items = posts.slice(start, start + POSTS_PER_PAGE);

  return (
    <>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2">
        {items.map((post) => (
          <li key={post.slug}>
            <PostCard
              post={post}
              className="h-full"
              sizes="(min-width: 768px) 384px, (min-width: 640px) 50vw, 100vw"
            />
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </>
  );
}
