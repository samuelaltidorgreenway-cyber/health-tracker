"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { StarRating } from "@/components/star-rating";
import { EnergyLevel } from "@/components/energy-level";
import { saveEntry } from "@/lib/storage";
import { ExerciseType, EXERCISE_LABELS, HealthEntry } from "@/lib/types";

interface HealthFormProps {
  onSaved: () => void;
}

export function HealthForm({ onSaved }: HealthFormProps) {
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [exerciseType, setExerciseType] = useState<ExerciseType>("none");
  const [exerciseDetails, setExerciseDetails] = useState("");
  const [dietRating, setDietRating] = useState(3);
  const [dietNotes, setDietNotes] = useState("");
  const [weight, setWeight] = useState("");
  const [energyLevel, setEnergyLevel] = useState(3);
  const [notes, setNotes] = useState("");
  const [saved, setSaved] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const entry: HealthEntry = {
      id: `${date}-${Date.now()}`,
      date,
      exerciseType,
      exerciseDetails,
      dietRating,
      dietNotes,
      weight: weight ? parseFloat(weight) : null,
      energyLevel,
      notes,
      createdAt: new Date().toISOString(),
    };

    saveEntry(entry);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);

    // Reset form
    setExerciseType("none");
    setExerciseDetails("");
    setDietRating(3);
    setDietNotes("");
    setWeight("");
    setEnergyLevel(3);
    setNotes("");
    onSaved();
  }

  return (
    <Card className="border-emerald-100 dark:border-emerald-900/50 dark:bg-gray-900">
      <CardHeader>
        <CardTitle className="text-emerald-700 dark:text-emerald-400 text-xl">Daily Health Entry</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Date */}
          <div className="space-y-2">
            <Label htmlFor="date">Date</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="max-w-xs"
            />
          </div>

          {/* Exercise Section */}
          <details open className="group">
            <summary className="cursor-pointer text-sm font-semibold text-gray-700 dark:text-gray-300 select-none list-none flex items-center gap-1.5">
              <span className="text-xs text-gray-400 group-open:rotate-90 transition-transform">&#9654;</span>
              Exercise
            </summary>
            <div className="mt-3 space-y-4 rounded-lg border border-gray-100 dark:border-gray-700 p-4 focus-within:ring-2 focus-within:ring-emerald-200 dark:focus-within:ring-emerald-800 transition-shadow">
              <div className="space-y-2">
                <Label>Exercise Type</Label>
                <Select
                  value={exerciseType}
                  onValueChange={(val) => setExerciseType(val as ExerciseType)}
                >
                  <SelectTrigger className="max-w-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(EXERCISE_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="exerciseDetails">Exercise Details</Label>
                <Input
                  id="exerciseDetails"
                  placeholder="e.g., 30 min jog, 5x5 squats..."
                  value={exerciseDetails}
                  onChange={(e) => setExerciseDetails(e.target.value)}
                />
              </div>
            </div>
          </details>

          {/* Diet Section */}
          <details open className="group">
            <summary className="cursor-pointer text-sm font-semibold text-gray-700 dark:text-gray-300 select-none list-none flex items-center gap-1.5">
              <span className="text-xs text-gray-400 group-open:rotate-90 transition-transform">&#9654;</span>
              Diet
            </summary>
            <div className="mt-3 space-y-4 rounded-lg border border-gray-100 dark:border-gray-700 p-4 focus-within:ring-2 focus-within:ring-emerald-200 dark:focus-within:ring-emerald-800 transition-shadow">
              <div className="space-y-2">
                <Label>Diet Quality</Label>
                <StarRating value={dietRating} onChange={setDietRating} />
              </div>

              <div className="space-y-2">
                <Label htmlFor="dietNotes">Diet Notes</Label>
                <Textarea
                  id="dietNotes"
                  placeholder="What did you eat today?"
                  value={dietNotes}
                  onChange={(e) => setDietNotes(e.target.value)}
                  rows={2}
                />
              </div>
            </div>
          </details>

          {/* Body Section */}
          <details open className="group">
            <summary className="cursor-pointer text-sm font-semibold text-gray-700 dark:text-gray-300 select-none list-none flex items-center gap-1.5">
              <span className="text-xs text-gray-400 group-open:rotate-90 transition-transform">&#9654;</span>
              Body
            </summary>
            <div className="mt-3 space-y-4 rounded-lg border border-gray-100 dark:border-gray-700 p-4 focus-within:ring-2 focus-within:ring-emerald-200 dark:focus-within:ring-emerald-800 transition-shadow">
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (lbs) — optional</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  placeholder="e.g., 175.5"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="max-w-xs"
                />
              </div>

              <div className="space-y-2">
                <Label>Energy Level</Label>
                <EnergyLevel value={energyLevel} onChange={setEnergyLevel} />
              </div>
            </div>
          </details>

          {/* Notes Section */}
          <details open className="group">
            <summary className="cursor-pointer text-sm font-semibold text-gray-700 dark:text-gray-300 select-none list-none flex items-center gap-1.5">
              <span className="text-xs text-gray-400 group-open:rotate-90 transition-transform">&#9654;</span>
              Notes
            </summary>
            <div className="mt-3 rounded-lg border border-gray-100 dark:border-gray-700 p-4 focus-within:ring-2 focus-within:ring-emerald-200 dark:focus-within:ring-emerald-800 transition-shadow">
              <div className="space-y-2">
                <Label htmlFor="notes">General Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="How are you feeling? Any observations..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          </details>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white transition-all duration-200"
            size="lg"
          >
            {saved ? (
              <span className="inline-flex items-center gap-2 animate-fade-in">
                <Check className="h-5 w-5" />
                Saved!
              </span>
            ) : (
              "Log Entry"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
