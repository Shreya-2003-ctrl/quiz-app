"use client";

import { useState } from "react";
import QuizSetup from "@/components/QuizSetup";
import QuizGame, { QuizResult } from "@/components/QuizGames";
import QuizResults from "@/components/QuizResult";
import { toast } from "sonner";
import {
  Category,
  Difficulty,
  getQuestions,
  Question,
} from "@/lib/questions";
import { addToLeaderboard, addToHistory } from "@/lib/storage";

type Phase = "setup" | "playing" | "results";

export default function Page() {
  const [phase, setPhase] = useState<Phase>("setup");

  const [playerName, setPlayerName] = useState("");
  const [category, setCategory] =
    useState<Category>("technology");
  const [difficulty, setDifficulty] =
    useState<Difficulty>("foundational");

  const [questions, setQuestions] = useState<Question[]>([]);
  const [result, setResult] = useState<QuizResult | null>(null);

  // 🚀 Start Quiz
  const handleStart = (
    name: string,
    cat: Category,
    diff: Difficulty
  ) => {
    setPlayerName(name);
    setCategory(cat);
    setDifficulty(diff);

    const generatedQuestions = getQuestions(cat, diff, 10);
    setQuestions(generatedQuestions);

    setPhase("playing");
  };

  // 🏁 Quiz Complete
  const handleComplete = (res: QuizResult) => {
    // 🎉 Toast Notification
    const score = res.totalScore;

    if (score > 800) {
      toast.success("🔥 Amazing! You crushed it!", {
        description: "Top performance 🏆",
      });
    } else if (score > 500) {
      toast("👍 Good job!", {
        description: "Keep improving 🚀",
      });
    } else {
      toast("😅 Keep practicing!", {
        description: "You’ll get better 💪",
      });
    }

    const correctAnswers = res.answers.filter(a => a.correct).length;

    const accuracy = Math.round(
      (correctAnswers / res.answers.length) * 100
    );

    const avgTime =
      res.answers.length > 0
        ? res.totalTime / res.answers.length
        : 0;

    // 💾 Save leaderboard
    addToLeaderboard({
      name: playerName,
      score: res.totalScore,
      accuracy,
      category,
      difficulty,
      date: new Date().toISOString(),
      avgTime,
    });

    // 📊 Save history
    addToHistory({
      score: res.totalScore,
      accuracy,
      date: new Date().toISOString(),
    });

    setResult(res);
    setPhase("results");
  };

  // 🔁 Restart
  const handlePlayAgain = () => {
  setPhase("setup");
  setResult(null);
  setQuestions([]);        // clear questions
  setPlayerName("");       // reset name
  setCategory("technology");
  setDifficulty("foundational");
  localStorage.clear();
};

  // 🎮 Game Screen
  if (phase === "playing") {
    return (
      <QuizGame
        questions={questions}
        difficulty={difficulty}
        onComplete={handleComplete}
      />
    );
  }

  // 🏆 Result Screen
  if (phase === "results" && result) {
    return (
      <QuizResults
        result={result}
        playerName={playerName}
        category={category}
        difficulty={difficulty}
        onPlayAgain={handlePlayAgain}
      />
    );
  }

  // ⚙️ Setup Screen
  return <QuizSetup key={phase} onStart={handleStart} />;
}