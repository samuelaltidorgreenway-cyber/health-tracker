"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WeeklyAverage } from "@/lib/analysis";

interface NumericAveragesProps {
  averages: WeeklyAverage[];
}

export function NumericAverages({ averages }: NumericAveragesProps) {
  if (averages.length === 0) {
    return (
      <Card className="dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-base">Weekly Averages</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 text-center py-4">No data yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="dark:bg-gray-900">
      <CardHeader>
        <CardTitle className="text-base">Weekly Averages</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {averages.map((week) => (
            <div
              key={week.weekLabel}
              className="min-w-[160px] rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-3 shrink-0 hover:shadow-sm hover:border-emerald-200 dark:hover:border-emerald-700 transition-all"
            >
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{week.weekLabel}</p>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Diet</span>
                  <span className="font-medium dark:text-gray-200">
                    {week.avgDiet !== null ? week.avgDiet.toFixed(1) : "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Energy</span>
                  <span className="font-medium dark:text-gray-200">
                    {week.avgEnergy !== null ? week.avgEnergy.toFixed(1) : "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500 dark:text-gray-400">Weight</span>
                  <span className="font-medium dark:text-gray-200">
                    {week.avgWeight !== null ? `${week.avgWeight.toFixed(1)} lbs` : "—"}
                  </span>
                </div>
                <p className="text-xs text-gray-400 dark:text-gray-500 pt-1">{week.entryCount} entries</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
