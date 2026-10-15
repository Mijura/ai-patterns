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
      <ul className="mt-6 flex flex-col gap-3">
        {items.map((post) => (
          <li key={post.slug}>
            <PostCard post={post} />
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
