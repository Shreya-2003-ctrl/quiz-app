"use client";

import { motion } from "framer-motion";
import { QuizResult } from "./QuizGames";
import { Category, Difficulty, CATEGORIES, DIFFICULTIES } from "@/lib/questions";
import { getLeaderboard, getHistory } from "@/lib/storage";
import { RotateCcw, Trophy, Target, Zap, TrendingUp } from "lucide-react";

interface Props {
  result: QuizResult;
  playerName: string;
  category: Category;
  difficulty: Difficulty;
  onPlayAgain: () => void;
}

export default function QuizResults({
  result,
  playerName,
  category,
  difficulty,
  onPlayAgain,
}: Props) {
  const totalQuestions = result.answers.length;

  const correctCount = result.answers.filter(a => a.correct).length;

  const accuracy = totalQuestions
    ? Math.round((correctCount / totalQuestions) * 100)
    : 0;

  const avgTime =
    totalQuestions > 0
      ? (result.totalTime / totalQuestions).toFixed(1)
      : "0";

  const leaderboard = getLeaderboard();

  const rank =
    leaderboard.findIndex(
      e => e.name === playerName && e.score === result.totalScore
    ) + 1;

  const history = getHistory();

  const categoryLabel =
    CATEGORIES.find(c => c.value === category)?.label ?? category;

  const diffLabel =
    DIFFICULTIES.find(d => d.value === difficulty)?.label ?? difficulty;

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        {/* Score */}
        <div className="bg-white p-6 rounded-xl shadow mb-4 text-center">
          <p className="text-sm text-gray-500 mb-2">
            {categoryLabel} · {diffLabel}
          </p>

          <h1 className="text-3xl font-bold">{result.totalScore}</h1>

          <p className="text-sm text-gray-500">
            by {playerName}
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <MetricCard label="Accuracy" value={`${accuracy}%`} icon={<Target />} />
          <MetricCard label="Speed" value={`${avgTime}s`} icon={<Zap />} />
          <MetricCard label="Rank" value={rank > 0 ? `#${rank}` : "-"} icon={<Trophy />} />
        </div>

        {/* Play Again */}
        <button
          onClick={onPlayAgain}
          className="w-full bg-blue-500 text-white p-3 rounded mb-4 flex items-center justify-center gap-2"
        >
          <RotateCcw size={16} />
          Play Again
        </button>

        {/* Leaderboard */}
        <div className="bg-white text-gray-800 p-4 rounded-xl shadow">
          <h2 className="flex items-center gap-2 mb-3 text-sm font-semibold">
            <TrendingUp size={16} />
            Leaderboard
          </h2>

          {leaderboard.slice(0, 10).map((entry, i) => (
            <div
              key={i}
              className={`flex justify-between p-2 rounded ${
                entry.name === playerName &&
                entry.score === result.totalScore
                  ? "bg-blue-400"
                  : ""
              }`}
            >
              <span>{i + 1}. {entry.name}</span>
              <span>{entry.score}</span>
            </div>
          ))}

          {leaderboard.length === 0 && (
            <p className="text-center text-gray-400">No entries yet</p>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function MetricCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="bg-blue-400 p-4 rounded text-center">
      <div className="mb-1">{icon}</div>
      <div className="font-bold">{value}</div>
      <div className="text-xs text-gray-500">{label}</div>
    </div>
  );
}