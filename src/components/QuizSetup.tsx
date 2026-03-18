"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CATEGORIES,
  DIFFICULTIES,
  Category,
  Difficulty,
} from "@/lib/questions";
import { ArrowRight } from "lucide-react";

interface Props {
  onStart: (name: string, category: Category, difficulty: Difficulty) => void;
}

export default function QuizSetup({ onStart }: Props) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Category>("technology");
  const [difficulty, setDifficulty] = useState<Difficulty>("foundational");

  const canStart = name.trim().length >= 2;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 ">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8"
      >
        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Smart Quiz
          </h1>
          <p className="text-gray-500 text-sm">
            Test your knowledge in a fun and easy way
          </p>
        </div>

        {/* Name Input */}
        <div className="mb-6">
          <label className="block text-xs font-semibold mb-2 text-gray-500">
            Your Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-300 transition-all"
          />
        </div>

        {/* Category Selection */}
        <div className="mb-6">
          <label className="block text-xs font-semibold mb-2 text-gray-500">
            Category
          </label>
          <div className="grid grid-cols-2 gap-3">
            {CATEGORIES.map(c => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-medium transition-all ${
                  category === c.value
                    ? "border-blue-400 bg-blue-50 text-blue-600"
                    : "border-gray-300 bg-gray-50 text-gray-800 hover:bg-blue-50"
                }`}
              >
                <span>{c.icon}</span>
                <span>{c.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Difficulty Selection */}
        <div className="mb-8">
          <label className="block text-xs font-semibold mb-2 text-gray-500">
            Difficulty
          </label>
          <div className="grid grid-cols-3 gap-3">
            {DIFFICULTIES.map(d => (
              <button
                key={d.value}
                onClick={() => setDifficulty(d.value)}
                className={`p-3 rounded-xl border text-sm font-medium text-center transition-all ${
                  difficulty === d.value
                    ? "border-blue-400 bg-blue-50 text-blue-600"
                    : "border-gray-300 bg-gray-50 text-gray-800 hover:bg-blue-50"
                }`}
              >
                <div>{d.label}</div>
                <div className="text-xs text-gray-400 mt-0.5">
                  {d.time}s/Q
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Start Button */}
        <button
          disabled={!canStart}
          onClick={() => onStart(name.trim(), category, difficulty)}
          className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl bg-blue-500 text-white font-semibold text-sm transition-all hover:bg-blue-600 active:scale-[0.97] disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Start Quiz
          <ArrowRight size={16} />
        </button>
      </motion.div>
    </div>
  );
}