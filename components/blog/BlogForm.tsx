"use client";

import * as React from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { CategorySelector } from "@/components/blog/CategorySelector";
import { StatusSelector } from "@/components/blog/StatusSelector";
import { RichTextEditorPlaceholder } from "@/components/blog/RichTextEditorPlaceholder";
import { ImageUploadPlaceholder } from "@/components/blog/ImageUploadPlaceholder";
import { slugify } from "@/utils/format";
import type { BlogFormValues } from "@/types/blog";

export interface BlogFormProps {
  initialValues?: Partial<BlogFormValues>;
  onSubmit: (values: BlogFormValues) => void | Promise<void>;
  isSubmitting?: boolean;
  submitLabel?: string;
}

const DEFAULT_VALUES: BlogFormValues = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  categoryId: null,
  status: "draft",
  coverImageUrl: null,
};

export function BlogForm({
  initialValues,
  onSubmit,
  isSubmitting = false,
  submitLabel = "Save Post",
}: BlogFormProps) {
  const [values, setValues] = React.useState<BlogFormValues>({
    ...DEFAULT_VALUES,
    ...initialValues,
  });

  const handleTitleChange = (title: string) => {
    setValues((prev) => ({
      ...prev,
      title,
      // Only auto-generate the slug while it hasn't been hand-edited.
      slug: prev.slug === slugify(prev.title) ? slugify(title) : prev.slug,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <Input
        label="Title"
        name="title"
        required
        value={values.title}
        onChange={(e) => handleTitleChange(e.target.value)}
      />
      <Input
        label="Slug"
        name="slug"
        required
        value={values.slug}
        onChange={(e) => setValues((prev) => ({ ...prev, slug: e.target.value }))}
        hint="Used in the post URL."
      />
      <Input
        label="Excerpt"
        name="excerpt"
        value={values.excerpt}
        onChange={(e) => setValues((prev) => ({ ...prev, excerpt: e.target.value }))}
        hint="A short summary shown in blog listings."
      />
      <div className="grid gap-6 sm:grid-cols-2">
        <CategorySelector
          value={values.categoryId ?? ""}
          onChange={(categoryId) => setValues((prev) => ({ ...prev, categoryId }))}
        />
        <StatusSelector
          value={values.status}
          onChange={(status) => setValues((prev) => ({ ...prev, status }))}
        />
      </div>
      <ImageUploadPlaceholder
        value={values.coverImageUrl}
        onChange={(coverImageUrl) => setValues((prev) => ({ ...prev, coverImageUrl }))}
      />
      <RichTextEditorPlaceholder
        value={values.content}
        onChange={(content) => setValues((prev) => ({ ...prev, content }))}
      />
      <div className="flex justify-end">
        <Button type="submit" isLoading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
