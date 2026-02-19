"use client";

import { format, parseISO } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HealthEntry, EXERCISE_LABELS } from "@/lib/types";

interface EntryCardProps {
  entry: HealthEntry;
}

const ENERGY_LABELS = ["Very Low", "Low", "Moderate", "High", "Very High"];

function Stars({ count }: { count: number }) {
  return (
    <span className="text-yellow-400">
      {"★".repeat(count)}
      <span className="text-gray-300">{"★".repeat(5 - count)}</span>
    </span>
  );
}

export function EntryCard({ entry }: EntryCardProps) {
  const dateLabel = format(parseISO(entry.date), "EEEE, MMM d, yyyy");

  return (
    <Card className="border-l-4 border-l-emerald-400">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg text-emerald-700">{dateLabel}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 text-sm">
        {/* Exercise */}
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <div>
            <span className="font-medium text-gray-500">Exercise:</span>{" "}
            <span className="text-gray-900">
              {EXERCISE_LABELS[entry.exerciseType]}
            </span>
          </div>
          {entry.exerciseDetails && (
            <div className="text-gray-600 italic">{entry.exerciseDetails}</div>
          )}
        </div>

        {/* Diet */}
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <div>
            <span className="font-medium text-gray-500">Diet:</span>{" "}
            <Stars count={entry.dietRating} />
          </div>
          {entry.dietNotes && (
            <div className="text-gray-600 italic">{entry.dietNotes}</div>
          )}
        </div>

        {/* Weight & Energy */}
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {entry.weight !== null && (
            <div>
              <span className="font-medium text-gray-500">Weight:</span>{" "}
              <span className="text-gray-900">{entry.weight} lbs</span>
            </div>
          )}
          <div>
            <span className="font-medium text-gray-500">Energy:</span>{" "}
            <span className="text-gray-900">
              {entry.energyLevel}/5 — {ENERGY_LABELS[entry.energyLevel - 1]}
            </span>
          </div>
        </div>

        {/* Notes */}
        {entry.notes && (
          <div className="pt-2 border-t border-gray-100">
            <span className="font-medium text-gray-500">Notes:</span>{" "}
            <span className="text-gray-700">{entry.notes}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
