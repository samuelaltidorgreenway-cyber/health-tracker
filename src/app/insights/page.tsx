"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { subDays } from "date-fns";
import { Button } from "@/components/ui/button";
import { SkeletonChart } from "@/components/loading-skeleton";
import { getEntries } from "@/lib/storage";
import { HealthEntry } from "@/lib/types";
import {
  prepareTimeSeries,
  computeStreak,
  computeWeeklyAverages,
  computeExerciseBreakdown,
  extractWordFrequencies,
  extractPhraseFrequencies,
} from "@/lib/analysis";
import { WeightChart } from "@/components/insights/weight-chart";
import { EnergyTrendChart } from "@/components/insights/energy-trend-chart";
import { DietRatingChart } from "@/components/insights/diet-rating-chart";
import { ExerciseBreakdownChart } from "@/components/insights/exercise-breakdown-chart";
import { StreakCounter } from "@/components/insights/streak-counter";
import { NumericAverages } from "@/components/insights/numeric-averages";
import { TextAnalysis } from "@/components/insights/text-analysis";
import { AiInsights } from "@/components/insights/ai-insights";

type TimeRange = "7d" | "30d" | "90d" | "all";

const RANGE_LABELS: Record<TimeRange, string> = {
  "7d": "7 Days",
  "30d": "30 Days",
  "90d": "90 Days",
  all: "All Time",
};

export default function InsightsPage() {
  const [allEntries, setAllEntries] = useState<HealthEntry[]>([]);
  const [range, setRange] = useState<TimeRange>("30d");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setAllEntries(getEntries());
    setIsLoaded(true);
  }, []);

  const filtered = useMemo(() => {
    if (range === "all") return allEntries;
    const days = range === "7d" ? 7 : range === "30d" ? 30 : 90;
    const cutoff = subDays(new Date(), days).toISOString().slice(0, 10);
    return allEntries.filter((e) => e.date >= cutoff);
  }, [allEntries, range]);

  const timeSeries = useMemo(() => prepareTimeSeries(filtered), [filtered]);
  const streak = useMemo(() => computeStreak(allEntries), [allEntries]);
  const weeklyAverages = useMemo(() => computeWeeklyAverages(filtered), [filtered]);
  const exerciseBreakdown = useMemo(() => computeExerciseBreakdown(filtered), [filtered]);
  const words = useMemo(() => extractWordFrequencies(filtered), [filtered]);
  const phrases = useMemo(() => extractPhraseFrequencies(filtered), [filtered]);

  return (
    <main className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">Insights</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">{filtered.length} entries in range</p>
          </div>
        </div>

        {/* Time range selector */}
        <div className="flex gap-1 rounded-lg bg-gray-100 dark:bg-gray-800 p-1">
          {(Object.keys(RANGE_LABELS) as TimeRange[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                range === r
                  ? "bg-white dark:bg-gray-700 text-emerald-700 dark:text-emerald-400 font-medium shadow-sm"
                  : "text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
              }`}
            >
              {RANGE_LABELS[r]}
            </button>
          ))}
        </div>
      </div>

      {!isLoaded ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SkeletonChart />
          <SkeletonChart />
          <SkeletonChart />
          <SkeletonChart />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400 dark:text-gray-500">
          <p className="text-lg">No entries in this time range.</p>
          <p className="text-sm mt-1">Try selecting a wider range or add some entries first.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Streaks */}
          <div className="animate-fade-in-up" style={{ "--delay": "0ms" } as React.CSSProperties}>
            <StreakCounter streak={streak} />
          </div>

          {/* Charts - 2 column grid on larger screens */}
          <div
            className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up"
            style={{ "--delay": "80ms" } as React.CSSProperties}
          >
            <WeightChart data={timeSeries} />
            <EnergyTrendChart data={timeSeries} />
            <DietRatingChart data={timeSeries} />
            <ExerciseBreakdownChart data={exerciseBreakdown} />
          </div>

          {/* Weekly averages */}
          <div className="animate-fade-in-up" style={{ "--delay": "160ms" } as React.CSSProperties}>
            <NumericAverages averages={weeklyAverages} />
          </div>

          {/* Text analysis */}
          <div className="animate-fade-in-up" style={{ "--delay": "240ms" } as React.CSSProperties}>
            <TextAnalysis words={words} phrases={phrases} />
          </div>

          {/* AI Insights */}
          <div className="animate-fade-in-up" style={{ "--delay": "320ms" } as React.CSSProperties}>
            <AiInsights entries={filtered} />
          </div>
        </div>
      )}
    </main>
  );
}
