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

interface EnergyTrendChartProps {
  data: TimeSeriesPoint[];
}

export function EnergyTrendChart({ data }: EnergyTrendChartProps) {
  if (data.length < 2) {
    return (
      <Card className="dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-base">Energy Level Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 text-center py-8">
            Need at least 2 entries to show trend.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="dark:bg-gray-900">
      <CardHeader>
        <CardTitle className="text-base">Energy Level Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <defs>
              <linearGradient id="energyGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS.blue} stopOpacity={0.3} />
                <stop offset="100%" stopColor={CHART_COLORS.blue} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="[stroke:#e5e7eb] dark:[stroke:#4b5563]" />
            <XAxis dataKey="dateLabel" tick={{ fontSize: 12 }} className="[&_text]:fill-gray-500 dark:[&_text]:fill-gray-400" />
            <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fontSize: 12 }} width={30} className="[&_text]:fill-gray-500 dark:[&_text]:fill-gray-400" />
            <Tooltip
              content={<ChartTooltip formatter={(v) => [`${v}/5`, "Energy"]} />}
            />
            <Area
              type="monotone"
              dataKey="energyLevel"
              fill="url(#energyGradient)"
              stroke="none"
            />
            <Line
              type="monotone"
              dataKey="energyLevel"
              stroke={CHART_COLORS.blue}
              strokeWidth={2}
              dot={{ r: 3 }}
              activeDot={{ r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
