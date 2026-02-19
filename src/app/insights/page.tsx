"use client";

import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { subDays } from "date-fns";
import { Button } from "@/components/ui/button";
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

  useEffect(() => {
    setAllEntries(getEntries());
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
            <h1 className="text-2xl font-bold text-emerald-700">Insights</h1>
            <p className="text-sm text-gray-500">{filtered.length} entries in range</p>
          </div>
        </div>

        {/* Time range selector */}
        <div className="flex gap-1 rounded-lg bg-gray-100 p-1">
          {(Object.keys(RANGE_LABELS) as TimeRange[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                range === r
                  ? "bg-white text-emerald-700 font-medium shadow-sm"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {RANGE_LABELS[r]}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-lg">No entries in this time range.</p>
          <p className="text-sm mt-1">Try selecting a wider range or add some entries first.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Streaks */}
          <StreakCounter streak={streak} />

          {/* Charts - 2 column grid on larger screens */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <WeightChart data={timeSeries} />
            <EnergyTrendChart data={timeSeries} />
            <DietRatingChart data={timeSeries} />
            <ExerciseBreakdownChart data={exerciseBreakdown} />
          </div>

          {/* Weekly averages */}
          <NumericAverages averages={weeklyAverages} />

          {/* Text analysis */}
          <TextAnalysis words={words} phrases={phrases} />

          {/* AI Insights */}
          <AiInsights entries={filtered} />
        </div>
      )}
    </main>
  );
}
