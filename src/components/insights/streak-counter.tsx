"use client";

import { Flame, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { StreakResult } from "@/lib/analysis";

interface StreakCounterProps {
  streak: StreakResult;
}

export function StreakCounter({ streak }: StreakCounterProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950/40 dark:to-orange-900/30 border-orange-200 dark:border-orange-800/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
        <CardContent className="flex items-center gap-3 pt-6">
          <Flame className={`h-8 w-8 text-orange-500 ${streak.current > 0 ? "animate-pulse" : ""}`} />
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{streak.current}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Current Streak</p>
          </div>
        </CardContent>
      </Card>
      <Card className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950/40 dark:to-yellow-900/30 border-yellow-200 dark:border-yellow-800/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
        <CardContent className="flex items-center gap-3 pt-6">
          <Trophy className="h-8 w-8 text-yellow-500" />
          <div>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{streak.longest}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Longest Streak</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
