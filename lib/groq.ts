import Groq from "groq-sdk";

export const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-120b";

export interface GroqMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface GroqOptions {
  temperature?: number;
  maxTokens?: number;
}

function getGroqClient(): Groq {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    throw new Error("GROQ_API_KEY is not configured in environment variables.");
  }
  return new Groq({ apiKey });
}

async function createChatCompletion(
  messages: GroqMessage[],
  options: GroqOptions = {}
): Promise<string> {
  const groq = getGroqClient();
  const response = await groq.chat.completions.create({
    model: GROQ_MODEL,
    messages,
    temperature: options.temperature ?? 0.7,
    max_tokens: options.maxTokens ?? 1024,
  });

  return response.choices[0]?.message?.content ?? "";
}

/**
 * Single-turn prompt — for insights, analysis, tips, and goal coaching.
 */
export async function askGroq(
  prompt: string,
  system?: string,
  options?: GroqOptions
): Promise<string> {
  const messages: GroqMessage[] = [];
  if (system) messages.push({ role: "system", content: system });
  messages.push({ role: "user", content: prompt });

  return createChatCompletion(messages, options);
}

/**
 * Multi-turn conversation — for chat and late night mode.
 */
export async function chatWithGroq(
  messages: { role: "user" | "assistant"; content: string }[],
  system?: string,
  options?: GroqOptions
): Promise<string> {
  const fullMessages: GroqMessage[] = [];
  if (system) fullMessages.push({ role: "system", content: system });
  fullMessages.push(...messages);

  return createChatCompletion(fullMessages, options);
}
