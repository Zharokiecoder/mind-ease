import { NextRequest, NextResponse } from "next/server";
import { askGemma } from "@/lib/gemma";

const SYSTEM = `You are an expert academic advisor and study strategist for university students in Nigeria and Africa.
When given a list of courses, exam dates, assignments, and available study hours, create a realistic, practical day-by-day study plan.

Format your response as a clear, structured plan with:
- A brief overview paragraph
- Daily schedule entries formatted as: **Day (Date):** [what to study and for how long]
- Practical tips tailored to the student's situation
- A motivating closing line

Keep it realistic — factor in rest days, don't overload any single day.
Write in a warm, encouraging tone. Be specific about which topics to cover each day.`;

export async function POST(req: NextRequest) {
  try {
    const { courses, exams, assignments, hoursPerDay } = await req.json();

    const prompt = `Please create a personalized study plan for me.

My courses and exam dates:
${courses.map((c: { name: string; examDate: string }) => `- ${c.name}: Exam on ${c.examDate}`).join("\n")}

Upcoming assignments:
${assignments.length > 0 ? assignments.map((a: { title: string; dueDate: string }) => `- ${a.title}: Due ${a.dueDate}`).join("\n") : "No pending assignments"}

I can study for approximately ${hoursPerDay} hours per day.

Please create a day-by-day study plan starting from today that helps me prepare effectively for all my exams and complete my assignments on time.`;

    const plan = await askGemma(prompt, SYSTEM);
    return NextResponse.json({ plan });

  } catch (error) {
    console.error("Study planner error:", error);
    return NextResponse.json(
      { error: "Failed to generate study plan. Make sure Ollama is running." },
      { status: 500 }
    );
  }
}
