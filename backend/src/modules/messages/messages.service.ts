import { prisma } from "../../config/prisma";
import { ApiError } from "../../utils/ApiError";
import { getAICompletion } from "../../ai/client";
import { buildSystemPrompt, buildTurnPrompt } from "../../ai/promptBuilder";
import { parseTurnResponse } from "../../ai/responseParser";

export async function submitMessage(
  userId: string,
  debateId: string,
  content: string
) {
  const debate = await prisma.debate.findFirst({
    where: { id: debateId, userId },
    include: { messages: { orderBy: { createdAt: "asc" } } },
  });

  if (!debate) {
    throw ApiError.notFound("Debate not found");
  }

  if (debate.status === "COMPLETED") {
    throw ApiError.badRequest("This debate has already ended");
  }

  const system = buildSystemPrompt({
    topic: debate.topic,
    aiStance: debate.aiStance,
    userStance: debate.userStance,
    personality: debate.personality,
    difficulty: debate.difficulty,
  });

  const history = debate.messages.map((m) => ({
    sender: m.sender,
    content: m.content,
  }));

  const prompt = buildTurnPrompt(
    {
      topic: debate.topic,
      aiStance: debate.aiStance,
      userStance: debate.userStance,
      personality: debate.personality,
      difficulty: debate.difficulty,
    },
    history,
    content
  );

  const raw = await getAICompletion({ system, prompt, maxTokens: 1200 });
  const parsed = parseTurnResponse(raw);

  const overallScore =
    (parsed.scores.logic +
      parsed.scores.evidence +
      parsed.scores.clarity +
      parsed.scores.persuasiveness) /
    4;

  const result = await prisma.$transaction(async (tx) => {
    const userMessage = await tx.message.create({
      data: {
        debateId,
        sender: "USER",
        content,
        score: {
          create: {
            logic: parsed.scores.logic,
            evidence: parsed.scores.evidence,
            clarity: parsed.scores.clarity,
            persuasiveness: parsed.scores.persuasiveness,
            overallScore,
            suggestion: parsed.suggestion,
          },
        },
        fallacies: {
          create: parsed.fallacies.map((f) => ({
            type: f.type,
            explanation: f.explanation,
          })),
        },
      },
      include: { score: true, fallacies: true },
    });

    const aiMessage = await tx.message.create({
      data: {
        debateId,
        sender: "AI",
        content: parsed.counterArgument,
      },
    });

    await tx.debate.update({
      where: { id: debateId },
      data: { updatedAt: new Date() },
    });

    return { userMessage, aiMessage };
  });

  return result;
}
