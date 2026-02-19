import { NextRequest, NextResponse } from "next/server";
import { HealthEntry, EXERCISE_LABELS } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const { entries, apiKey } = (await request.json()) as {
      entries: HealthEntry[];
      apiKey: string;
    };

    if (!apiKey || !apiKey.startsWith("sk-ant-")) {
      return NextResponse.json(
        { error: "Invalid Anthropic API key." },
        { status: 400 }
      );
    }

    if (!entries || entries.length === 0) {
      return NextResponse.json(
        { error: "No entries provided." },
        { status: 400 }
      );
    }

    const summary = entries
      .sort((a, b) => a.date.localeCompare(b.date))
      .map(
        (e) =>
          `${e.date}: Exercise=${EXERCISE_LABELS[e.exerciseType]}${e.exerciseDetails ? ` (${e.exerciseDetails})` : ""}, Diet=${e.dietRating}/5${e.dietNotes ? ` (${e.dietNotes})` : ""}, Energy=${e.energyLevel}/5${e.weight ? `, Weight=${e.weight}lbs` : ""}${e.notes ? `, Notes: ${e.notes}` : ""}`
      )
      .join("\n");

    const prompt = `You are a health insights analyst. Analyze the following daily health log entries and provide actionable insights. Focus on:
1. Patterns and correlations (e.g., exercise type vs energy, diet rating trends)
2. Notable streaks or changes
3. Specific, actionable recommendations based on the data
4. Encouragement for positive habits observed

Keep your response concise (3-5 paragraphs). Use plain text, no markdown headers.

Health Log Data (${entries.length} entries):
${summary}`;

    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-5-20250929",
        max_tokens: 1024,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      await response.text();
      return NextResponse.json(
        { error: `Anthropic API error: ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const content = data.content?.[0]?.text ?? "No insights generated.";

    return NextResponse.json({ insights: content });
  } catch {
    return NextResponse.json(
      { error: "Failed to generate insights." },
      { status: 500 }
    );
  }
}
