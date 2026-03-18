"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Question, DIFFICULTIES, Difficulty } from "@/lib/questions";
import { Check, X } from "lucide-react";

interface Props {
  questions: Question[];
  difficulty: Difficulty;
  onComplete: (results: QuizResult) => void;
}

export interface QuizResult {
  answers: {
    questionId: string;
    selectedIndex: number;
    correct: boolean;
    timeSpent: number;
  }[];
  totalScore: number;
  totalTime: number;
}

export default function QuizGame({
  questions,
  difficulty,
  onComplete,
}: Props) {
  const maxTime =
    DIFFICULTIES.find(d => d.value === difficulty)!.time;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number>(maxTime);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<QuizResult["answers"]>([]);
  const [score, setScore] = useState(0);

  const question = questions[currentIndex];
  const isAnswered = selected !== null;
  const isCorrect = selected === question.correctIndex;

  const advance = useCallback(() => {
    const newAnswers = [
      ...answers,
      {
        questionId: question.id,
        selectedIndex: selected ?? -1,
        correct: selected === question.correctIndex,
        timeSpent: maxTime - timeLeft,
      },
    ];

    const newScore =
      score + (selected === question.correctIndex ? 100 : 0);

    if (currentIndex + 1 >= questions.length) {
      onComplete({
        answers: newAnswers,
        totalScore: newScore,
        totalTime: newAnswers.reduce(
          (s, a) => s + a.timeSpent,
          0
        ),
      });
      return;
    }

    setAnswers(newAnswers);
    setScore(newScore);
    setCurrentIndex(i => i + 1);
    setSelected(null);
    setTimeLeft(maxTime);
  }, [
    answers,
    question,
    selected,
    score,
    currentIndex,
    questions.length,
    maxTime,
    timeLeft,
    onComplete,
  ]);

  // Timer
  useEffect(() => {
    if (isAnswered) return;

    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          setSelected(-1);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isAnswered]);

  // Auto move next
  useEffect(() => {
    if (!isAnswered) return;

    const delay = isCorrect ? 1000 : 2000;
    const timer = setTimeout(advance, delay);
    return () => clearTimeout(timer);
  }, [isAnswered, isCorrect, advance]);

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelected(index);
  };

  const progress =
    ((currentIndex + (isAnswered ? 1 : 0)) /
      questions.length) *
    100;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 ">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="mb-6 flex justify-between items-center">
          <div className="text-sm text-black">
            Question {currentIndex + 1}/{questions.length}
          </div>
          <div className="flex items-center text-gray-500 gap-4 text-sm font-medium">
            <span>Score: {score}</span>
            <span className="px-2 py-1 rounded-md bg-amber-500 text-blue-800 font-mono">
              {timeLeft}s
            </span>
          </div>
        </div>

        {/* Progress */}
        <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden mb-6">
          <motion.div
            className="h-full bg-blue-500"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white p-6 rounded-2xl shadow"
          >
            <h2 className="text-xl font-semibold mb-6 text-gray-800">
              {question.question}
            </h2>

            <div className="space-y-3">
              {question.options.map((option, i) => {
                const isSelected = selected === i;
                const isCorrectOption =
                  i === question.correctIndex;

                const baseStyle =
                  "flex items-center justify-between p-4 border text-black rounded-xl text-left font-medium transition-all";

                const selectedStyle = isAnswered
                  ? isCorrectOption
                    ? "bg-green-100 border-green-500 text-green-700"
                    : isSelected
                    ? "bg-red-100 border-red-500 text-red-700"
                    : "bg-gray-100 border-gray-300 text-black opacity-70"
                  : "hover:bg-gray-100 border-gray-300 bg-white";

                return (
                  <button
                    key={i}
                    onClick={() => handleSelect(i)}
                    disabled={isAnswered}
                    className={`${baseStyle} ${selectedStyle}`}
                  >
                    <span>{option}</span>

                    {isAnswered && (
                      <span>
                        {isCorrectOption ? (
                          <Check className="w-5 h-5 text-green-600" />
                        ) : isSelected ? (
                          <X className="w-5 h-5 text-red-600" />
                        ) : null}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}