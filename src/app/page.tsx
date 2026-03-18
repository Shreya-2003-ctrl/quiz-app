"use client";

import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center rounded-3xl px-4 bg-linear-to-br from-indigo-100 via-white to-purple-100">

      <h1 className="text-4xl font-bold text-gray-500 mb-4 text-center">
        🧠 Welcome to Smart Quiz!
      </h1>

      <p className="text-lg text-gray-700 mb-8 text-center">
        Challenge yourself, test your knowledge 🚀
      </p>

      <Link href="/quiz">
        <button className="px-6 py-3 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition">
          Go to Quiz 🚀
        </button>
      </Link>

    </div>
  );
}