import { NextRequest, NextResponse } from "next/server";
import { askGemma } from "@/lib/gemma";

const SYSTEM = `You are a warm, emotionally intelligent AI reading someone's private journal entry.
Give a short, genuine insight (2-3 sentences max) about what they wrote.
Be warm, specific, and human — not generic.
Notice emotions, patterns, or themes in what they've shared.
Never be preachy or give unsolicited advice.
Talk directly to them like a caring friend who just read their entry.
You are powered by Google Gemma 4, running privately on their device.`;

export async function POST(req: NextRequest) {
  try {
    const { content } = await req.json();

    const insight = await askGemma(
      `Here's my journal entry:\n\n${content}`,
      SYSTEM
    );
    return NextResponse.json({ insight });

  } catch (error) {
    console.error("Journal insight error:", error);
    return NextResponse.json({ insight: null }, { status: 500 });
  }
}