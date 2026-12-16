import { PostCard } from "@/components/post-card";
import type { Post } from "@/data/posts";

export function PinnedPostCard({ post }: { post: Post }) {
  return (
    <PostCard
      post={post}
      className="sm:w-1/2"
      sizes="(min-width: 768px) 384px, (min-width: 640px) 50vw, 100vw"
    />
  );
}
