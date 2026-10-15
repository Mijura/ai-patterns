import { CardLink } from "@/components/card-link";
import type { Post } from "@/data/posts";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function PostCard({ post }: { post: Post }) {
  return (
    <CardLink href={post.href} title={post.title} meta={formatDate(post.publishedAt)}>
      {post.description}
    </CardLink>
  );
}
