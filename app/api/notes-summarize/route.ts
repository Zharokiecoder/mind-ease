import { NextRequest, NextResponse } from "next/server";
import { askGemma } from "@/lib/gemma";

const SYSTEMS: Record<string, string> = {
  summary: `You are an expert academic note-taker. Summarize the provided lecture notes into a clear, concise summary (3-5 paragraphs). Focus on the main ideas and important points. Write in a clear, student-friendly style.`,

  concepts: `You are an expert academic tutor. Extract and explain the key concepts from these lecture notes. List each concept with:
- **Concept name** (bold)
- A 1-2 sentence plain-English explanation
- Why it matters

Format as a clean list. Be thorough but concise.`,

  flashcards: `You are an expert study tool creator. Create 8-12 flashcards from these lecture notes.
Format each flashcard exactly as:
CARD [number]:
Q: [Question]
A: [Answer]

Make questions test understanding, not just recall. Cover the most important concepts.`,

  quiz: `You are an expert exam question writer. Create 6-8 multiple choice practice quiz questions from these lecture notes.
Format each question exactly as:
Q[number]: [Question text]
A) [option]
B) [option]
C) [option]
D) [option]
Answer: [correct letter]
Explanation: [brief explanation of why]

Make questions realistic exam-style. Vary difficulty.`,
};

export async function POST(req: NextRequest) {
  try {
    const { notes, mode } = await req.json();
    const system = SYSTEMS[mode] || SYSTEMS.summary;

    const result = await askGemma(
      `Here are the lecture notes:\n\n${notes}`,
      system
    );
    return NextResponse.json({ result });

  } catch (error) {
    console.error("Notes summarize error:", error);
    return NextResponse.json(
      { error: "Failed to process notes. Make sure Ollama is running." },
      { status: 500 }
    );
  }
}
