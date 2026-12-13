"use client";

import { useState } from "react";
import { Pagination } from "@/components/pagination";
import { PostCard } from "@/components/post-card";
import { getPostsPage } from "@/data/posts";

export function WritingList() {
  const [page, setPage] = useState(1);
  const { items, totalPages } = getPostsPage(page);

  return (
    <>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {items.map((post) => (
          <li key={post.slug}>
            <PostCard
              post={post}
              className="h-full"
              sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
            />
          </li>
        ))}
      </ul>
      <Pagination
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </>
  );
}
