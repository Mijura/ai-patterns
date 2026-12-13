import { PostCard } from "@/components/post-card";
import type { Post } from "@/data/posts";

export function PinnedPostCard({ post }: { post: Post }) {
  return (
    <PostCard
      post={post}
      className="sm:w-2/3"
      sizes="(min-width: 1024px) 427px, (min-width: 640px) 67vw, 100vw"
    />
  );
}
