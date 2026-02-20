"use client";

import { useState, useMemo } from "react";
import { Search, ClipboardList, SearchX } from "lucide-react";
import { Input } from "@/components/ui/input";
import { EntryCard } from "@/components/entry-card";
import { EmptyState } from "@/components/empty-state";
import { HealthEntry } from "@/lib/types";

interface SearchEntriesProps {
  entries: HealthEntry[];
}

export function SearchEntries({ entries }: SearchEntriesProps) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) {
      return entries.slice(0, 7);
    }
    const lower = query.toLowerCase();
    return entries.filter(
      (e) =>
        e.exerciseDetails.toLowerCase().includes(lower) ||
        e.dietNotes.toLowerCase().includes(lower) ||
        e.notes.toLowerCase().includes(lower) ||
        e.date.includes(lower)
    );
  }, [entries, query]);

  return (
    <div>
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        <Input
          type="text"
          placeholder="Search entries..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {query.trim() && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
          {filtered.length} {filtered.length === 1 ? "result" : "results"} found
        </p>
      )}

      {filtered.length === 0 ? (
        query.trim() ? (
          <EmptyState
            icon={SearchX}
            title="No entries match your search."
            subtitle="Try a different keyword or date."
          />
        ) : (
          <EmptyState
            icon={ClipboardList}
            title="No entries yet."
            subtitle="Fill out the form above to log your first day!"
          />
        )
      ) : (
        <div className="space-y-4">
          {filtered.map((entry, i) => {
            const prevEntry = filtered[i + 1];
            const prevWeight = prevEntry?.weight ?? null;
            return (
              <EntryCard
                key={entry.id}
                entry={entry}
                prevWeight={prevWeight}
                index={i}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
