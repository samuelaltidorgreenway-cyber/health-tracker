"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartTooltip } from "@/components/chart-tooltip";
import { TimeSeriesPoint } from "@/lib/analysis";
import { CHART_COLORS } from "@/lib/chart-config";

interface DietRatingChartProps {
  data: TimeSeriesPoint[];
}

export function DietRatingChart({ data }: DietRatingChartProps) {
  if (data.length < 2) {
    return (
      <Card className="dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-base">Diet Rating</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 text-center py-8">
            Need at least 2 entries to show chart.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="dark:bg-gray-900">
      <CardHeader>
        <CardTitle className="text-base">Diet Rating</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="[stroke:#e5e7eb] dark:[stroke:#4b5563]" />
            <XAxis dataKey="dateLabel" tick={{ fontSize: 12 }} className="[&_text]:fill-gray-500 dark:[&_text]:fill-gray-400" />
            <YAxis domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} tick={{ fontSize: 12 }} width={30} className="[&_text]:fill-gray-500 dark:[&_text]:fill-gray-400" />
            <Tooltip
              content={<ChartTooltip formatter={(v) => [`${v}/5`, "Diet"]} />}
            />
            <Bar
              dataKey="dietRating"
              fill={CHART_COLORS.amber}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
