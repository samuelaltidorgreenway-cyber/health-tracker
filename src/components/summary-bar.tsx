"use client";

import { Flame, CheckCircle2, XCircle, CalendarDays } from "lucide-react";
import { HealthEntry } from "@/lib/types";
import { computeStreak } from "@/lib/analysis";
import { format } from "date-fns";

interface SummaryBarProps {
  entries: HealthEntry[];
}

export function SummaryBar({ entries }: SummaryBarProps) {
  if (entries.length === 0) return null;

  const streak = computeStreak(entries);
  const today = format(new Date(), "yyyy-MM-dd");
  const loggedToday = entries.some((e) => e.date === today);

  return (
    <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 px-3 py-1 text-sm font-medium">
        <CalendarDays className="h-3.5 w-3.5" />
        {entries.length} entries
      </span>

      <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-100 dark:bg-orange-900/40 text-orange-700 dark:text-orange-300 px-3 py-1 text-sm font-medium">
        <Flame className="h-3.5 w-3.5" />
        {streak.current} day streak
      </span>

      <span
        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-medium ${
          loggedToday
            ? "bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300"
            : "bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400"
        }`}
      >
        {loggedToday ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          <XCircle className="h-3.5 w-3.5" />
        )}
        {loggedToday ? "Logged today" : "Not logged today"}
      </span>
    </div>
  );
}
