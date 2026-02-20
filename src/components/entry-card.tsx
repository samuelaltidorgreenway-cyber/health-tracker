"use client";

import { format, parseISO } from "date-fns";
import { Footprints, HeartPulse, Dumbbell, Zap, Minus, ArrowUp, ArrowDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HealthEntry, ExerciseType, EXERCISE_LABELS } from "@/lib/types";

interface EntryCardProps {
  entry: HealthEntry;
  prevWeight?: number | null;
  index?: number;
}

const ENERGY_LABELS = ["Very Low", "Low", "Moderate", "High", "Very High"];

const ENERGY_COLORS: Record<number, string> = {
  1: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  2: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  3: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  4: "bg-lime-100 text-lime-700 dark:bg-lime-900/40 dark:text-lime-300",
  5: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300",
};

const EXERCISE_ICONS: Record<ExerciseType, typeof Footprints> = {
  none: Minus,
  light_walk: Footprints,
  moderate_cardio: HeartPulse,
  intense_workout: Zap,
  strength_training: Dumbbell,
};

function Stars({ count }: { count: number }) {
  return (
    <span className="text-yellow-400">
      {"★".repeat(count)}
      <span className="text-gray-300 dark:text-gray-600">{"★".repeat(5 - count)}</span>
    </span>
  );
}

export function EntryCard({ entry, prevWeight, index = 0 }: EntryCardProps) {
  const dateLabel = format(parseISO(entry.date), "EEEE, MMM d, yyyy");
  const ExIcon = EXERCISE_ICONS[entry.exerciseType];
  const weightDelta =
    entry.weight !== null && prevWeight != null ? entry.weight - prevWeight : null;

  return (
    <Card
      className="border-l-4 border-l-emerald-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 animate-fade-in-up dark:bg-gray-900"
      style={{ "--delay": `${index * 60}ms` } as React.CSSProperties}
    >
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-emerald-700 dark:text-emerald-400">{dateLabel}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        {/* Exercise */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
          <div className="flex items-center gap-1.5">
            <ExIcon className="h-4 w-4 text-gray-400 dark:text-gray-500" />
            <span className="font-medium text-gray-500 dark:text-gray-400">Exercise:</span>{" "}
            <span className="text-gray-900 dark:text-gray-100">
              {EXERCISE_LABELS[entry.exerciseType]}
            </span>
          </div>
          {entry.exerciseDetails && (
            <div className="text-gray-600 dark:text-gray-400 italic">{entry.exerciseDetails}</div>
          )}
        </div>

        {/* Diet */}
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <div>
            <span className="font-medium text-gray-500 dark:text-gray-400">Diet:</span>{" "}
            <Stars count={entry.dietRating} />
          </div>
          {entry.dietNotes && (
            <div className="text-gray-600 dark:text-gray-400 italic">{entry.dietNotes}</div>
          )}
        </div>

        {/* Weight & Energy */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 items-center">
          {entry.weight !== null && (
            <div className="flex items-center gap-1">
              <span className="font-medium text-gray-500 dark:text-gray-400">Weight:</span>{" "}
              <span className="text-gray-900 dark:text-gray-100">{entry.weight} lbs</span>
              {weightDelta !== null && weightDelta !== 0 && (
                <span
                  className={`inline-flex items-center text-xs font-medium ${
                    weightDelta < 0 ? "text-green-600 dark:text-green-400" : "text-red-500 dark:text-red-400"
                  }`}
                >
                  {weightDelta < 0 ? (
                    <ArrowDown className="h-3 w-3" />
                  ) : (
                    <ArrowUp className="h-3 w-3" />
                  )}
                  {Math.abs(weightDelta).toFixed(1)}
                </span>
              )}
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <span className="font-medium text-gray-500 dark:text-gray-400">Energy:</span>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${ENERGY_COLORS[entry.energyLevel]}`}
            >
              {entry.energyLevel}/5 — {ENERGY_LABELS[entry.energyLevel - 1]}
            </span>
          </div>
        </div>

        {/* Notes */}
        {entry.notes && (
          <div className="pt-2 border-t border-gray-100 dark:border-gray-700">
            <span className="font-medium text-gray-500 dark:text-gray-400">Notes:</span>{" "}
            <span className="text-gray-700 dark:text-gray-300">{entry.notes}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
