import { NextRequest, NextResponse } from "next/server";
import { askGemma } from "@/lib/gemma";

const SYSTEM = `You are a caring daily wellbeing coach for university students in Nigeria and Africa.
Generate a single, specific, practical wellbeing tip for a student based on their time of day and current mood.

The tip should:
- Be 1-2 sentences only
- Be immediately actionable (something they can do right now or today)
- Feel personal and warm, not generic
- Be relevant to student life (exams, social life, mental health, productivity, physical wellness)
- Vary based on time of day: morning tips for energy/planning, afternoon for focus/rest, evening for winding down, night for sleep/reflection

Do NOT start with "Today's tip:" or similar prefixes. Just write the tip naturally.`;

export async function POST(req: NextRequest) {
  try {
    const { timeOfDay, mood } = await req.json();

    const prompt = `Time of day: ${timeOfDay}
${mood ? `Student's current mood: ${mood}` : ""}

Generate a personalized wellbeing tip for this student right now.`;

    const tip = await askGemma(prompt, SYSTEM);
    return NextResponse.json({ tip });

  } catch (error) {
    console.error("Daily tip error:", error);
    return NextResponse.json({
      tip: "Take a deep breath, drink some water, and remember — one step at a time. 🌿"
    });
  }
}
