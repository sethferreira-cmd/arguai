import { prisma } from "../../config/prisma";
import { ApiError } from "../../utils/ApiError";
import { CreateDebateInput } from "./debates.validators";
import { getAICompletion } from "../../ai/client";
import { buildSystemPrompt, buildOpeningPrompt } from "../../ai/promptBuilder";
import { Stance } from "@prisma/client";

function opposite(stance: Stance): Stance {
  return stance === "FOR" ? "AGAINST" : "FOR";
}

export async function createDebate(userId: string, input: CreateDebateInput) {
  const aiStance = opposite(input.userStance);

  const debate = await prisma.debate.create({
    data: {
      userId,
      topic: input.topic,
      userStance: input.userStance,
      aiStance,
      personality: input.personality,
      difficulty: input.difficulty,
    },
  });

  const system = buildSystemPrompt({
    topic: debate.topic,
    aiStance: debate.aiStance,
    userStance: debate.userStance,
    personality: debate.personality,
    difficulty: debate.difficulty,
  });

  const openingText = await getAICompletion({
    system,
    prompt: buildOpeningPrompt({
      topic: debate.topic,
      aiStance: debate.aiStance,
      userStance: debate.userStance,
      personality: debate.personality,
      difficulty: debate.difficulty,
    }),
    maxTokens: 300,
  });

  const openingMessage = await prisma.message.create({
    data: { debateId: debate.id, sender: "AI", content: openingText.trim() },
  });

  return { debate, openingMessage };
}

export async function listDebates(userId: string, page: number, pageSize: number) {
  const [debates, total] = await Promise.all([
    prisma.debate.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * pageSize,
      take: pageSize,
      include: {
        _count: { select: { messages: true } },
      },
    }),
    prisma.debate.count({ where: { userId } }),
  ]);

  return { debates, total, page, pageSize };
}

export async function getDebateById(userId: string, debateId: string) {
  const debate = await prisma.debate.findFirst({
    where: { id: debateId, userId },
    include: {
      messages: {
        orderBy: { createdAt: "asc" },
        include: { score: true, fallacies: true },
      },
    },
  });

  if (!debate) {
    throw ApiError.notFound("Debate not found");
  }

  return debate;
}

export async function endDebate(userId: string, debateId: string) {
  const debate = await prisma.debate.findFirst({ where: { id: debateId, userId } });
  if (!debate) {
    throw ApiError.notFound("Debate not found");
  }

  return prisma.debate.update({
    where: { id: debateId },
    data: { status: "COMPLETED" },
  });
}

export async function deleteDebate(userId: string, debateId: string) {
  const debate = await prisma.debate.findFirst({ where: { id: debateId, userId } });
  if (!debate) {
    throw ApiError.notFound("Debate not found");
  }

  await prisma.debate.delete({ where: { id: debateId } });
}
