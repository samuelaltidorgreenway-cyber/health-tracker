"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface TextAnalysisProps {
  words: { word: string; count: number }[];
  phrases: { phrase: string; count: number }[];
}

export function TextAnalysis({ words, phrases }: TextAnalysisProps) {
  if (words.length === 0 && phrases.length === 0) {
    return (
      <Card className="dark:bg-gray-900">
        <CardHeader>
          <CardTitle className="text-base">Common Words & Phrases</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 text-center py-4">
            Add more detailed notes to see patterns.
          </p>
        </CardContent>
      </Card>
    );
  }

  const maxCount = words.length > 0 ? words[0].count : 1;

  return (
    <Card className="dark:bg-gray-900">
      <CardHeader>
        <CardTitle className="text-base">Common Words & Phrases</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {words.length > 0 && (
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Top Words</p>
            <div className="flex flex-wrap gap-1.5">
              {words.map(({ word, count }) => {
                const scale = 0.75 + (count / maxCount) * 0.5;
                return (
                  <span
                    key={word}
                    className="inline-block rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 px-2.5 py-0.5"
                    style={{ fontSize: `${scale}rem` }}
                  >
                    {word}
                    <span className="text-emerald-500 dark:text-emerald-400 ml-1 text-xs">{count}</span>
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {phrases.length > 0 && (
          <div>
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Top Phrases</p>
            <ol className="space-y-1">
              {phrases.map(({ phrase, count }, i) => (
                <li key={phrase} className="text-sm flex items-center gap-2">
                  <span className="text-gray-400 w-5 text-right">{i + 1}.</span>
                  <span className="text-gray-700 dark:text-gray-300">{phrase}</span>
                  <span className="text-gray-400 dark:text-gray-500 text-xs">({count})</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
