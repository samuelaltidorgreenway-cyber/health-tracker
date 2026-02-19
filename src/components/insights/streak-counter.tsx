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
      <Card>
        <CardContent className="flex items-center gap-3 pt-6">
          <Flame className="h-8 w-8 text-orange-500" />
          <div>
            <p className="text-2xl font-bold text-gray-900">{streak.current}</p>
            <p className="text-sm text-gray-500">Current Streak</p>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="flex items-center gap-3 pt-6">
          <Trophy className="h-8 w-8 text-yellow-500" />
          <div>
            <p className="text-2xl font-bold text-gray-900">{streak.longest}</p>
            <p className="text-sm text-gray-500">Longest Streak</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
