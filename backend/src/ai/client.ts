import OpenAI from "openai";
import { env } from "../config/env";
import { ApiError } from "../utils/ApiError";

const nvidia = new OpenAI({
  apiKey: env.anthropicApiKey,
  baseURL: env.nvidiaBaseUrl,
});

interface CompletionOptions {
  system: string;
  prompt: string;
  maxTokens?: number;
}

export async function getAICompletion({
  system,
  prompt,
  maxTokens = 1200,
}: CompletionOptions): Promise<string> {
  try {
    const response = await nvidia.chat.completions.create({
      model: env.aiModel,
      max_tokens: maxTokens,
      messages: [
        { role: "system", content: system },
        { role: "user", content: prompt },
      ],
    });

    const text = response.choices?.[0]?.message?.content;

    if (!text) {
      throw new Error("AI response contained no text content");
    }

    return text;
  } catch (err) {
    console.error("AI completion error:", err);
    throw ApiError.internal("Failed to get a response from the AI engine");
  }
}