import { Select } from "@/components/ui/Select";
import { BLOG_CATEGORIES } from "@/data/blog-categories";

export interface CategorySelectorProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export function CategorySelector({ value, onChange, error }: CategorySelectorProps) {
  return (
    <Select
      label="Category"
      name="categoryId"
      placeholder="Select a category"
      value={value}
      error={error}
      onChange={(e) => onChange(e.target.value)}
      options={BLOG_CATEGORIES.map((category) => ({
        label: category.name,
        value: category.id,
      }))}
    />
  );
}
