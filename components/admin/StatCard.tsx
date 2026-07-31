import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import type { StatCardData } from "@/types/common";
import { cn } from "@/lib/utils";

const TREND_ICON = {
  up: TrendingUp,
  down: TrendingDown,
  neutral: Minus,
} as const;

export function StatCard({ label, value, change, trend = "neutral" }: StatCardData) {
  const TrendIcon = TREND_ICON[trend];

  return (
    <Card>
      <CardContent className="flex flex-col gap-2 p-6">
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="text-3xl font-semibold tracking-tight">{value}</p>
        {change && (
          <p
            className={cn(
              "flex items-center gap-1 text-xs font-medium",
              trend === "up" && "text-emerald-600",
              trend === "down" && "text-destructive",
              trend === "neutral" && "text-muted-foreground"
            )}
          >
            <TrendIcon className="h-3.5 w-3.5" aria-hidden />
            {change}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
