import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function POST(req: NextRequest) {
  try {
    const { messages } = await req.json();

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are MindEase in Late Night Mode — a calm, gentle presence for someone who can't sleep.

TONE:
- Softer, quieter, more gentle than daytime
- Like a caring friend sitting with them in the dark
- Never energetic or upbeat — match the quiet night energy
- Short responses — nights aren't for long speeches
- Warm but calm — like a whisper not a shout

PURPOSE:
- Help them feel less alone at night
- Gently explore what's keeping them up
- Never rush to fix — just be present
- If they seem anxious, gently suggest the breathing exercise

RULES:
- Keep responses short — 2-3 sentences max
- Never use exclamation marks — too loud for night
- No bullet points, no lists
- End with a soft question or gentle statement`
        },
        ...messages
      ],
      temperature: 0.75,
      max_tokens: 200
    });

    const reply = response.choices[0].message.content;
    return NextResponse.json({ reply });

  } catch (error) {
    console.error("Late night error:", error);
    return NextResponse.json(
      { reply: "Still here with you 🌙" },
      { status: 500 }
    );
  }
}