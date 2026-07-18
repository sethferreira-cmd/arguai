-- CreateEnum
CREATE TYPE "Stance" AS ENUM ('FOR', 'AGAINST');

-- CreateEnum
CREATE TYPE "Sender" AS ENUM ('USER', 'AI');

-- CreateEnum
CREATE TYPE "Personality" AS ENUM ('PROFESSOR', 'LAWYER', 'DEVILS_ADVOCATE', 'SOCRATIC');

-- CreateEnum
CREATE TYPE "Difficulty" AS ENUM ('BEGINNER', 'INTERMEDIATE', 'EXPERT');

-- CreateEnum
CREATE TYPE "DebateStatus" AS ENUM ('ACTIVE', 'COMPLETED');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "debates" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "topic" TEXT NOT NULL,
    "userStance" "Stance" NOT NULL,
    "aiStance" "Stance" NOT NULL,
    "personality" "Personality" NOT NULL,
    "difficulty" "Difficulty" NOT NULL,
    "status" "DebateStatus" NOT NULL DEFAULT 'ACTIVE',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "debates_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "messages" (
    "id" TEXT NOT NULL,
    "debateId" TEXT NOT NULL,
    "sender" "Sender" NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "messages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "argument_scores" (
    "id" TEXT NOT NULL,
    "messageId" TEXT NOT NULL,
    "logic" INTEGER NOT NULL,
    "evidence" INTEGER NOT NULL,
    "clarity" INTEGER NOT NULL,
    "persuasiveness" INTEGER NOT NULL,
    "overallScore" DOUBLE PRECISION NOT NULL,
    "suggestion" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "argument_scores_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fallacies" (
    "id" TEXT NOT NULL,
    "messageId" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "explanation" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fallacies_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE INDEX "debates_userId_idx" ON "debates"("userId");

-- CreateIndex
CREATE INDEX "messages_debateId_idx" ON "messages"("debateId");

-- CreateIndex
CREATE UNIQUE INDEX "argument_scores_messageId_key" ON "argument_scores"("messageId");

-- CreateIndex
CREATE INDEX "fallacies_messageId_idx" ON "fallacies"("messageId");

-- AddForeignKey
ALTER TABLE "debates" ADD CONSTRAINT "debates_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "messages" ADD CONSTRAINT "messages_debateId_fkey" FOREIGN KEY ("debateId") REFERENCES "debates"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "argument_scores" ADD CONSTRAINT "argument_scores_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES "messages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fallacies" ADD CONSTRAINT "fallacies_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES "messages"("id") ON DELETE CASCADE ON UPDATE CASCADE;
