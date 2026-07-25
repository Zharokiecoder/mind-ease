import { NextRequest, NextResponse } from "next/server";
import { askGemma } from "@/lib/gemma";

const SYSTEM = `You are an empathetic AI goal coach for university students. You specialize in helping Nigerian and African students achieve their academic and personal wellbeing goals.

When given a goal, its category, current progress, and optional notes, provide:
1. A warm, genuine acknowledgement of where they are
2. One specific, actionable next step they can take TODAY
3. A short encouragement that feels real — not generic

Keep your response to 3-4 sentences max. Be specific to their actual goal.
Write like a supportive mentor who truly believes in them.
Never be patronizing or overly cheerful — be genuine and grounded.`;

export async function POST(req: NextRequest) {
  try {
    const { goal, category, progress, note } = await req.json();

    const prompt = `My goal: "${goal}"
Category: ${category}
Current progress: ${progress}%
${note ? `Additional context: ${note}` : ""}

Please give me coaching on this goal.`;

    const coaching = await askGemma(prompt, SYSTEM);
    return NextResponse.json({ coaching });

  } catch (error) {
    console.error("Goal coach error:", error);
    return NextResponse.json(
      { error: "Could not get coaching right now. Make sure Ollama is running." },
      { status: 500 }
    );
  }
}
