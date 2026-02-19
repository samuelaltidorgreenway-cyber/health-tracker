import { HealthEntry } from "./types";

const STORAGE_KEY = "healthlog_entries";

export function getEntries(): HealthEntry[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as HealthEntry[];
  } catch {
    return [];
  }
}

export function saveEntry(entry: HealthEntry): void {
  const entries = getEntries();
  // Replace if same date exists, otherwise add
  const idx = entries.findIndex((e) => e.date === entry.date);
  if (idx >= 0) {
    entries[idx] = entry;
  } else {
    entries.push(entry);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function deleteEntry(id: string): void {
  const entries = getEntries().filter((e) => e.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getRecentEntries(count: number = 7): HealthEntry[] {
  return getEntries()
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, count);
}

export function searchEntries(query: string): HealthEntry[] {
  const all = getEntries().sort((a, b) => b.date.localeCompare(a.date));
  if (!query.trim()) return all;
  const lower = query.toLowerCase();
  return all.filter(
    (e) =>
      e.exerciseDetails.toLowerCase().includes(lower) ||
      e.dietNotes.toLowerCase().includes(lower) ||
      e.notes.toLowerCase().includes(lower) ||
      e.date.includes(lower)
  );
}
