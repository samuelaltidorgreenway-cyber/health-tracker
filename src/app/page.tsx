"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { BarChart3 } from "lucide-react";
import { HealthForm } from "@/components/health-form";
import { SearchEntries } from "@/components/search-entries";
import { SummaryBar } from "@/components/summary-bar";
import { SkeletonCard } from "@/components/loading-skeleton";
import { getEntries } from "@/lib/storage";
import { HealthEntry } from "@/lib/types";

export default function Home() {
  const [entries, setEntries] = useState<HealthEntry[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const loadEntries = useCallback(() => {
    const all = getEntries().sort((a, b) => b.date.localeCompare(a.date));
    setEntries(all);
  }, []);

  useEffect(() => {
    loadEntries();
    setIsLoaded(true);
  }, [loadEntries]);

  return (
    <main className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-emerald-700 dark:text-emerald-400">HealthLog</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Track your daily health, one entry at a time.</p>
        {entries.length > 0 && (
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 mt-3 text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 transition-colors"
          >
            <BarChart3 className="h-4 w-4" />
            View Insights
          </Link>
        )}
      </div>

      {/* Summary Bar */}
      {isLoaded && <SummaryBar entries={entries} />}

      {/* Form */}
      <div className="mb-10">
        <HealthForm onSaved={loadEntries} />
      </div>

      {/* Entries */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          {entries.length > 0 ? `Entries (${entries.length})` : "Recent Entries"}
        </h2>
        {!isLoaded ? (
          <div className="space-y-4">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : (
          <div className="animate-fade-in">
            <SearchEntries entries={entries} />
          </div>
        )}
      </div>
    </main>
  );
}
