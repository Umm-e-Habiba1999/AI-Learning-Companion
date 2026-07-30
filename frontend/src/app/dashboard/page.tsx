"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.replace("/login");
  };

  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <div className="flex justify-end">
          <button
            onClick={handleLogout}
            className="rounded-md bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
          >
            Logout
          </button>
        </div>
        <div className="rounded-lg bg-white dark:bg-zinc-950 p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
            Welcome back!
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Ready to continue your learning journey today?
          </p>
        </div>

        <div className="rounded-lg bg-white dark:bg-zinc-950 p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
            AI Teacher
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">
            Learn with simple explanations like a real teacher.
          </p>
          <a href="/chat" className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
            Start Learning
          </a>
        </div>

        <div className="rounded-lg bg-white dark:bg-zinc-950 p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
            Daily-Life Examples
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            See how concepts apply in real-world situations.
          </p>
          <a href="/examples" className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
            View Examples
          </a>
        </div>

        <div className="rounded-lg bg-white dark:bg-zinc-950 p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
            Interactive Quiz
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Practice concepts through engaging quizzes.
          </p>
          <a href="/quiz" className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
            Take Quiz
          </a>
        </div>

        <div className="rounded-lg bg-white dark:bg-zinc-950 p-6 shadow-sm border border-zinc-200 dark:border-zinc-800">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
            Learning Progress
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Track your learning journey step by step.
          </p>
          <a href="/progress" className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
            View Progress
          </a>
        </div>
      </div>
    </div>
  );
}