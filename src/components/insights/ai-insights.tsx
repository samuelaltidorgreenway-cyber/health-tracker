"use client";

import { useState } from "react";
import { Sparkles, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HealthEntry } from "@/lib/types";
import { ApiKeyDialog, useApiKey } from "./api-key-dialog";

interface AiInsightsProps {
  entries: HealthEntry[];
}

export function AiInsights({ entries }: AiInsightsProps) {
  const { apiKey, saveKey } = useApiKey();
  const [insights, setInsights] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = async () => {
    if (!apiKey) return;
    setLoading(true);
    setError(null);
    setInsights(null);

    try {
      const recent = [...entries]
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 30);

      const res = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entries: recent, apiKey }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to generate insights.");
      } else {
        setInsights(data.insights);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="dark:bg-gray-900">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Sparkles className="h-5 w-5 text-violet-500" />
          AI Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
            Enter your Anthropic API key to generate AI-powered insights from your health data.
          </p>
          <ApiKeyDialog apiKey={apiKey} onSave={saveKey} />
        </div>

        {apiKey && (
          <Button
            onClick={generate}
            disabled={loading || entries.length === 0}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 mr-2" />
                Generate Insights ({Math.min(entries.length, 30)} entries)
              </>
            )}
          </Button>
        )}

        {error && (
          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-3 text-sm text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        {insights && (
          <div className="rounded-lg bg-violet-50 dark:bg-violet-900/20 border border-violet-200 dark:border-violet-800 p-4">
            <div className="prose prose-sm max-w-none text-gray-700 dark:text-gray-300 whitespace-pre-line">
              {insights}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
