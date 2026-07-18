import { prisma } from "../../config/prisma";

export async function getOverview(userId: string) {
  const [totalDebates, totalCompleted, scoreAgg] = await Promise.all([
    prisma.debate.count({ where: { userId } }),
    prisma.debate.count({ where: { userId, status: "COMPLETED" } }),
    prisma.argumentScore.aggregate({
      where: { message: { debate: { userId } } },
      _avg: {
        logic: true,
        evidence: true,
        clarity: true,
        persuasiveness: true,
        overallScore: true,
      },
      _count: true,
    }),
  ]);

  return {
    totalDebates,
    totalCompleted,
    totalArguments: scoreAgg._count,
    averageScores: {
      logic: scoreAgg._avg.logic ?? 0,
      evidence: scoreAgg._avg.evidence ?? 0,
      clarity: scoreAgg._avg.clarity ?? 0,
      persuasiveness: scoreAgg._avg.persuasiveness ?? 0,
      overall: scoreAgg._avg.overallScore ?? 0,
    },
  };
}

export async function getFallacyBreakdown(userId: string) {
  const fallacies = await prisma.fallacy.groupBy({
    by: ["type"],
    where: { message: { debate: { userId } } },
    _count: { type: true },
    orderBy: { _count: { type: "desc" } },
    take: 10,
  });

  return fallacies.map((f) => ({ type: f.type, count: f._count.type }));
}

export async function getProgressOverTime(userId: string) {
  const scores = await prisma.argumentScore.findMany({
    where: { message: { debate: { userId } } },
    orderBy: { createdAt: "asc" },
    select: { overallScore: true, createdAt: true },
  });

  return scores.map((s) => ({
    date: s.createdAt.toISOString(),
    score: s.overallScore,
  }));
}
