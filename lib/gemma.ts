/**
 * MindEase — Gemma 4 (e2b) via Ollama
 * All AI features use this shared client. Ollama must be running locally.
 * Start: ollama serve  |  Pull model: ollama pull gemma4:e2b
 */

const OLLAMA_URL = process.env.OLLAMA_URL || "http://localhost:11434";
export const GEMMA_MODEL = "gemma4:e2b";

export interface GemmaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

/**
 * Single-turn prompt — for summarization, analysis, plan generation, etc.
 */
export async function askGemma(prompt: string, system?: string): Promise<string> {
  const messages: GemmaMessage[] = [];
  if (system) messages.push({ role: "system", content: system });
  messages.push({ role: "user", content: prompt });

  const response = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: GEMMA_MODEL,
      messages,
      stream: false,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Ollama error ${response.status}: ${text}`);
  }

  const data = await response.json();
  return data.message?.content ?? "";
}

/**
 * Multi-turn conversation — for chat and late night mode.
 * Prepends system message if provided.
 */
export async function chatWithGemma(
  messages: { role: "user" | "assistant"; content: string }[],
  system?: string
): Promise<string> {
  const fullMessages: GemmaMessage[] = [];
  if (system) fullMessages.push({ role: "system", content: system });
  fullMessages.push(...(messages as GemmaMessage[]));

  const response = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: GEMMA_MODEL,
      messages: fullMessages,
      stream: false,
    }),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Ollama error ${response.status}: ${text}`);
  }

  const data = await response.json();
  return data.message?.content ?? "";
}
