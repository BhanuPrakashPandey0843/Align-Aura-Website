import Link from "next/link";
import { Pencil, Eye } from "lucide-react";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";
import { EmptyState } from "@/components/ui/EmptyState";
import { StatusBadge } from "@/components/common/StatusBadge";
import { formatDate } from "@/utils/date";
import { ADMIN_ROUTES } from "@/constants/routes";
import type { BlogPost } from "@/types/blog";

export function BlogTable({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) {
    return (
      <EmptyState
        title="No blog posts yet"
        description="Posts you create will show up here, ready to publish."
      />
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Category</TableHead>
          <TableHead>Status</TableHead>
          <TableHead>Updated</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posts.map((post) => (
          <TableRow key={post.id}>
            <TableCell className="font-medium">{post.title}</TableCell>
            <TableCell className="text-muted-foreground">
              {post.category?.name ?? "Uncategorized"}
            </TableCell>
            <TableCell>
              <StatusBadge status={post.status} />
            </TableCell>
            <TableCell className="text-muted-foreground">
              {formatDate(post.updatedAt)}
            </TableCell>
            <TableCell>
              <div className="flex justify-end gap-2">
                <Link
                  href={ADMIN_ROUTES.blogPreview(post.id)}
                  aria-label={`Preview ${post.title}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-muted"
                >
                  <Eye className="h-4 w-4" aria-hidden />
                </Link>
                <Link
                  href={ADMIN_ROUTES.blogEdit(post.id)}
                  aria-label={`Edit ${post.title}`}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-border hover:bg-muted"
                >
                  <Pencil className="h-4 w-4" aria-hidden />
                </Link>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
