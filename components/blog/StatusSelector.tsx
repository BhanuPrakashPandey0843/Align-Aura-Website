import { Select } from "@/components/ui/Select";
import type { BlogStatus } from "@/types/blog";

const STATUS_OPTIONS: { label: string; value: BlogStatus }[] = [
  { label: "Draft", value: "draft" },
  { label: "Published", value: "published" },
  { label: "Archived", value: "archived" },
];

export interface StatusSelectorProps {
  value: BlogStatus;
  onChange: (value: BlogStatus) => void;
}

export function StatusSelector({ value, onChange }: StatusSelectorProps) {
  return (
    <Select
      label="Status"
      name="status"
      value={value}
      onChange={(e) => onChange(e.target.value as BlogStatus)}
      options={STATUS_OPTIONS}
    />
  );
}
