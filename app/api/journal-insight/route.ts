import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { content } = await req.json();

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are a warm, emotionally intelligent companion reading someone's private journal entry.
          Give a short, genuine insight (2-3 sentences max) about what they wrote.
          Be warm, specific, and human — not generic.
          Notice patterns, emotions, or themes.
          Never be preachy or give advice unless asked.
          Talk directly to them like a caring friend who just read their entry.`
        },
        {
          role: "user",
          content: `Here's my journal entry:\n\n${content}`
        }
      ],
      temperature: 0.8,
      max_tokens: 150
    });

    const insight = response.choices[0].message.content;
    return NextResponse.json({ insight });

  } catch (error) {
    console.error("Journal insight error:", error);
    return NextResponse.json({ insight: null }, { status: 500 });
  }
}