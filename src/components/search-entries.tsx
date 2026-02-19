"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { EntryCard } from "@/components/entry-card";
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
        <p className="text-sm text-gray-500 mb-3">
          {filtered.length} {filtered.length === 1 ? "result" : "results"} found
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          {query.trim() ? (
            <p className="text-lg">No entries match your search.</p>
          ) : (
            <>
              <p className="text-lg">No entries yet.</p>
              <p className="text-sm mt-1">Fill out the form above to log your first day!</p>
            </>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((entry) => (
            <EntryCard key={entry.id} entry={entry} />
          ))}
        </div>
      )}
    </div>
  );
}
