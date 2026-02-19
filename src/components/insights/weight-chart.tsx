"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TimeSeriesPoint } from "@/lib/analysis";
import { CHART_COLORS } from "@/lib/chart-config";

interface WeightChartProps {
  data: TimeSeriesPoint[];
}

export function WeightChart({ data }: WeightChartProps) {
  const withWeight = data.filter((d) => d.weight !== null);
  if (withWeight.length < 2) {
    return (
      <Card>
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
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Weight Over Time</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="dateLabel" tick={{ fontSize: 12 }} />
            <YAxis domain={[min, max]} tick={{ fontSize: 12 }} unit=" lbs" width={65} />
            <Tooltip
              formatter={(value) => [`${value} lbs`, "Weight"]}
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
