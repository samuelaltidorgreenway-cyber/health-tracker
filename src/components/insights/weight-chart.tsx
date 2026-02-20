"use client";

import {
  LineChart,
  Line,
  Area,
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

interface WeightChartProps {
  data: TimeSeriesPoint[];
}

export function WeightChart({ data }: WeightChartProps) {
  const withWeight = data.filter((d) => d.weight !== null);
  if (withWeight.length < 2) {
    return (
      <Card className="dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-base">Weight Over Time</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 text-center py-8">
            Need at least 2 weight entries to show chart.
          </p>
        </CardContent>
      </Card>
    );
  }

  const weights = withWeight.map((d) => d.weight as number);
  const min = Math.floor(Math.min(...weights) - 2);
  const max = Math.ceil(Math.max(...weights) + 2);

  return (
    <Card className="dark:bg-gray-900">
      <CardHeader>
        <CardTitle className="text-base">Weight Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <defs>
              <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.emerald} stopOpacity={0.3} />
                <stop offset="100%" stopColor={CHART_COLORS.emerald} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="[stroke:#e5e7eb] dark:[stroke:#4b5563]" />
            <XAxis dataKey="dateLabel" tick={{ fontSize: 12 }} className="[&_text]:fill-gray-500 dark:[&_text]:fill-gray-400" />
            <YAxis domain={[min, max]} tick={{ fontSize: 12 }} unit=" lbs" width={65} className="[&_text]:fill-gray-500 dark:[&_text]:fill-gray-400" />
            <Tooltip
              content={<ChartTooltip formatter={(v) => [`${v} lbs`, "Weight"]} />}
            />
            <Area
              type="monotone"
              dataKey="weight"
              fill="url(#weightGradient)"
              stroke="none"
              connectNulls
            />
            <Line
              type="monotone"
              dataKey="weight"
              stroke={CHART_COLORS.emerald}
              strokeWidth={2}
              connectNulls
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
