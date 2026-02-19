import { HealthEntry, ExerciseType, EXERCISE_LABELS } from "./types";
import { startOfWeek, format, parseISO, differenceInCalendarDays } from "date-fns";

// --- Word / phrase frequency ---

const STOPWORDS = new Set([
  "a", "an", "the", "and", "or", "but", "in", "on", "at", "to", "for",
  "of", "with", "by", "from", "is", "it", "was", "were", "be", "been",
  "being", "have", "has", "had", "do", "does", "did", "will", "would",
  "could", "should", "may", "might", "shall", "can", "need", "dare",
  "ought", "used", "i", "me", "my", "we", "our", "you", "your", "he",
  "him", "his", "she", "her", "they", "them", "their", "what", "which",
  "who", "whom", "this", "that", "these", "those", "am", "are", "was",
  "were", "been", "being", "have", "has", "had", "having", "do", "does",
  "did", "doing", "will", "would", "shall", "should", "can", "could",
  "may", "might", "must", "not", "no", "nor", "so", "very", "just",
  "about", "up", "out", "if", "then", "than", "too", "also", "some",
  "any", "all", "each", "every", "both", "few", "more", "most", "other",
  "into", "over", "after", "before", "between", "under", "again", "once",
  "here", "there", "when", "where", "why", "how", "as", "until", "while",
  "during", "through", "above", "below", "same", "only", "own", "such",
  "because", "its", "got", "get", "went", "going", "really", "much",
  "felt", "feeling", "today", "still", "bit", "like", "lot",
]);

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s'-]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 2 && !STOPWORDS.has(w));
}

function collectText(entries: HealthEntry[], fields: (keyof HealthEntry)[]): string[] {
  const texts: string[] = [];
  for (const entry of entries) {
    for (const field of fields) {
      const val = entry[field];
      if (typeof val === "string" && val.trim()) {
        texts.push(val);
      }
    }
  }
  return texts;
}

export function extractWordFrequencies(
  entries: HealthEntry[],
  fields: (keyof HealthEntry)[] = ["exerciseDetails", "dietNotes", "notes"]
): { word: string; count: number }[] {
  const freq = new Map<string, number>();
  for (const text of collectText(entries, fields)) {
    for (const word of tokenize(text)) {
      freq.set(word, (freq.get(word) ?? 0) + 1);
    }
  }
  return Array.from(freq.entries())
    .map(([word, count]) => ({ word, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 30);
}

export function extractPhraseFrequencies(
  entries: HealthEntry[],
  fields: (keyof HealthEntry)[] = ["exerciseDetails", "dietNotes", "notes"]
): { phrase: string; count: number }[] {
  const freq = new Map<string, number>();
  for (const text of collectText(entries, fields)) {
    const words = tokenize(text);
    for (let i = 0; i < words.length - 1; i++) {
      const bigram = `${words[i]} ${words[i + 1]}`;
      freq.set(bigram, (freq.get(bigram) ?? 0) + 1);
    }
  }
  return Array.from(freq.entries())
    .filter(([, count]) => count >= 2)
    .map(([phrase, count]) => ({ phrase, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 15);
}

// --- Numeric analysis ---

export interface WeeklyAverage {
  weekLabel: string;
  avgDiet: number | null;
  avgEnergy: number | null;
  avgWeight: number | null;
  entryCount: number;
}

export function computeWeeklyAverages(entries: HealthEntry[]): WeeklyAverage[] {
  const weeks = new Map<string, { diet: number[]; energy: number[]; weight: number[] }>();

  for (const entry of entries) {
    const weekStart = startOfWeek(parseISO(entry.date), { weekStartsOn: 1 });
    const key = format(weekStart, "yyyy-MM-dd");
    if (!weeks.has(key)) {
      weeks.set(key, { diet: [], energy: [], weight: [] });
    }
    const w = weeks.get(key)!;
    w.diet.push(entry.dietRating);
    w.energy.push(entry.energyLevel);
    if (entry.weight !== null) w.weight.push(entry.weight);
  }

  const avg = (arr: number[]) => (arr.length ? arr.reduce((s, v) => s + v, 0) / arr.length : null);

  return Array.from(weeks.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, w]) => ({
      weekLabel: `Week of ${format(parseISO(key), "MMM d")}`,
      avgDiet: avg(w.diet),
      avgEnergy: avg(w.energy),
      avgWeight: avg(w.weight),
      entryCount: w.diet.length,
    }));
}

// --- Streak ---

export interface StreakResult {
  current: number;
  longest: number;
}

export function computeStreak(entries: HealthEntry[]): StreakResult {
  if (entries.length === 0) return { current: 0, longest: 0 };

  const sortedDates = Array.from(new Set(entries.map((e) => e.date)))
    .sort()
    .map((d) => parseISO(d));

  let longest = 1;
  let current = 1;

  for (let i = 1; i < sortedDates.length; i++) {
    if (differenceInCalendarDays(sortedDates[i], sortedDates[i - 1]) === 1) {
      current++;
    } else {
      current = 1;
    }
    longest = Math.max(longest, current);
  }

  // Check if current streak includes today or yesterday
  const today = new Date();
  const lastDate = sortedDates[sortedDates.length - 1];
  const daysSinceLast = differenceInCalendarDays(today, lastDate);
  if (daysSinceLast > 1) {
    current = 0;
  }

  return { current, longest };
}

// --- Exercise breakdown ---

export interface ExerciseBreakdownItem {
  type: string;
  label: string;
  count: number;
}

export function computeExerciseBreakdown(entries: HealthEntry[]): ExerciseBreakdownItem[] {
  const counts = new Map<ExerciseType, number>();
  for (const entry of entries) {
    counts.set(entry.exerciseType, (counts.get(entry.exerciseType) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([type, count]) => ({
      type,
      label: EXERCISE_LABELS[type],
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

// --- Time series ---

export interface TimeSeriesPoint {
  date: string;
  dateLabel: string;
  dietRating: number;
  energyLevel: number;
  weight: number | null;
  exerciseType: ExerciseType;
}

export function prepareTimeSeries(entries: HealthEntry[]): TimeSeriesPoint[] {
  return [...entries]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((e) => ({
      date: e.date,
      dateLabel: format(parseISO(e.date), "MMM d"),
      dietRating: e.dietRating,
      energyLevel: e.energyLevel,
      weight: e.weight,
      exerciseType: e.exerciseType,
    }));
}
