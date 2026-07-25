import { NextRequest, NextResponse } from "next/server";
import { askGemma } from "@/lib/gemma";

const SYSTEM = `You are a compassionate AI wellbeing analyst. You analyze a student's journal entries to find patterns and provide helpful insights.

When given journal entries, respond with a JSON object containing exactly these fields:
{
  "moodTrend": "A 1-2 sentence description of the overall mood pattern you noticed",
  "triggers": ["trigger 1", "trigger 2", "trigger 3"],
  "habits": ["positive habit 1", "positive habit 2"],
  "weeklySummary": "A warm, supportive 2-3 sentence weekly wellbeing summary addressed directly to the student"
}

Be empathetic, specific to what they actually wrote, and constructive. Never be judgmental.
Return ONLY the JSON object — no other text before or after it.`;

export async function POST(req: NextRequest) {
  try {
    const { entries } = await req.json();

    if (!entries || entries.length === 0) {
      return NextResponse.json({
        moodTrend: "No entries to analyze yet.",
        triggers: [],
        habits: [],
        weeklySummary: "Write a few journal entries and I'll analyze your patterns for you."
      });
    }

    const entriesText = entries
      .slice(0, 10) // Analyze last 10 entries
      .map((e: { content: string; created_at: string }, i: number) =>
        `Entry ${i + 1} (${new Date(e.created_at).toLocaleDateString()}):\n${e.content}`
      )
      .join("\n\n---\n\n");

    const raw = await askGemma(
      `Please analyze these journal entries:\n\n${entriesText}`,
      SYSTEM
    );

    // Parse JSON from Gemma's response
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error("No JSON in response");
    const analysis = JSON.parse(jsonMatch[0]);

    return NextResponse.json(analysis);

  } catch (error) {
    console.error("Journal analysis error:", error);
    return NextResponse.json({
      moodTrend: "Could not analyze entries right now.",
      triggers: [],
      habits: [],
      weeklySummary: "Make sure Ollama is running and try again."
    }, { status: 500 });
  }
}
