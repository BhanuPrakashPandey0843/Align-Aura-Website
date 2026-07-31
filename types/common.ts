export interface SelectOption {
  label: string;
  value: string;
}

export interface StatCardData {
  id: string;
  label: string;
  value: string;
  change?: string;
  trend?: "up" | "down" | "neutral";
}

export interface ActivityItem {
  id: string;
  title: string;
  description: string;
  timestamp: string;
}

// Generic async-state wrapper. Services return data in this shape so UI
// components can render loading / error / empty states consistently once
// real data-fetching is wired in.
export interface AsyncState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}
