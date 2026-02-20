"use client";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartTooltip } from "@/components/chart-tooltip";
import { ExerciseBreakdownItem } from "@/lib/analysis";
import { PIE_COLORS } from "@/lib/chart-config";

interface ExerciseBreakdownChartProps {
  data: ExerciseBreakdownItem[];
}

export function ExerciseBreakdownChart({ data }: ExerciseBreakdownChartProps) {
  if (data.length === 0) {
    return (
      <Card className="dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-base">Exercise Breakdown</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 text-center py-8">No exercise data yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="dark:bg-gray-900">
      <CardHeader>
        <CardTitle className="text-base">Exercise Breakdown</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              dataKey="count"
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius={90}
              label={({ name, percent }) =>
                `${name} (${((percent ?? 0) * 100).toFixed(0)}%)`
              }
              labelLine={{ strokeWidth: 1 }}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              content={<ChartTooltip formatter={(v) => [`${v} days`, "Count"]} />}
            />
            <Legend wrapperStyle={{ fontSize: "0.875rem" }} formatter={(value) => <span className="text-gray-700 dark:text-gray-300">{value}</span>} />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
