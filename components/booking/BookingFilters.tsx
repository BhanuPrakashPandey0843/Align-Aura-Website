"use client";

import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type { BookingFilterValues } from "@/types/booking";

export interface BookingFiltersProps {
  values: BookingFilterValues;
  onChange: (values: BookingFilterValues) => void;
}

const STATUS_OPTIONS = [
  { label: "All Statuses", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Confirmed", value: "confirmed" },
  { label: "Completed", value: "completed" },
  { label: "Cancelled", value: "cancelled" },
];

export function BookingFilters({ values, onChange }: BookingFiltersProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Input
        label="Search"
        placeholder="Search by client name…"
        value={values.query}
        onChange={(e) => onChange({ ...values, query: e.target.value })}
      />
      <Select
        label="Status"
        value={values.status}
        onChange={(e) =>
          onChange({ ...values, status: e.target.value as BookingFilterValues["status"] })
        }
        options={STATUS_OPTIONS}
      />
      <Input
        label="Date"
        type="date"
        value={values.dateFrom ?? ""}
        onChange={(e) => onChange({ ...values, dateFrom: e.target.value || null })}
      />
    </div>
  );
}
