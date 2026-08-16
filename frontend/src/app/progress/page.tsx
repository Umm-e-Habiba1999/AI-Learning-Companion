"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LoadingSpinner } from "@/components/LoadingSpinner";

interface ProgressData {
  progress_percent: number;
  topics_completed: number;
  total_attempts: number;
  current_goal: string;
}

export default function Progress() {
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  const [progressData, setProgressData] = useState<ProgressData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
      return;
    }

    const fetchProgress = async () => {
      try {
        const response = await fetch(`${API_URL}/api/progress`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const data = await response.json().catch(() => null);
          setError(data?.detail || "Failed to load progress");
        } else {
          const data = await response.json();
          setProgressData(data);
        }
      } catch {
        setError("Network error. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProgress();
  }, [API_URL, router]);

  if (isLoading) {
    return (
      <div className="flex flex-col min-h-screen bg-background text-text-primary">
        <div className="max-w-5xl mx-auto px-4 py-8 w-full">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft-lavender/30 text-accent-lavender">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 19V6l12-3v13"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5v14m0 0l-5 5m5-5l5 5"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary dark:text-zinc-100">
                Learning Progress
              </h1>
              <p className="text-sm text-text-secondary dark:text-zinc-300">
                Track your learning journey and stay motivated.
              </p>
            </div>
          </div>

          <div className="card">
            <div className="flex items-center gap-3">
              <LoadingSpinner size="h-4 w-4" />
              <span className="text-sm text-text-secondary dark:text-zinc-300">
                Loading your progress...
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col min-h-screen bg-background text-text-primary">
        <div className="max-w-5xl mx-auto px-4 py-8 w-full">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft-lavender/30 text-accent-lavender">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 19V6l12-3v13"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5v14m0 0l-5 5m5-5l5 5"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary dark:text-zinc-100">
                Learning Progress
              </h1>
              <p className="text-sm text-text-secondary dark:text-zinc-300">
                Track your learning journey and stay motivated.
              </p>
            </div>
          </div>

          <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-4 text-sm text-red-600 dark:text-red-400">
            {error}
          </div>
        </div>
      </div>
    );
  }

  if (!progressData) {
    return (
      <div className="flex flex-col min-h-screen bg-background text-text-primary">
        <div className="max-w-5xl mx-auto px-4 py-8 w-full">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft-lavender/30 text-accent-lavender">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 19V6l12-3v13"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5v14m0 0l-5 5m5-5l5 5"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary dark:text-zinc-100">
                Learning Progress
              </h1>
              <p className="text-sm text-text-secondary dark:text-zinc-300">
                Track your learning journey and stay motivated.
              </p>
            </div>
          </div>

          <div className="card">
            <p className="text-sm text-text-secondary dark:text-zinc-300">
              No progress data available yet. Start learning to see your progress
              here!
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-text-primary">
      <div className="max-w-5xl mx-auto px-4 py-8 w-full">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft-lavender/30 text-accent-lavender">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 19V6l12-3v13"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 5v14m0 0l-5 5m5-5l5 5"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary dark:text-zinc-100">
              Learning Progress
            </h1>
            <p className="text-sm text-text-secondary dark:text-zinc-300">
              Track your learning journey and stay motivated.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          {/* Overall Progress */}
          <div className="card">
            <h2 className="text-lg font-semibold text-text-primary dark:text-zinc-100 mb-4">
              Overall Progress
            </h2>

            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-text-secondary dark:text-zinc-300">
                Completion
              </span>
              <span className="text-2xl font-bold text-primary dark:text-zinc-50">
                {progressData.progress_percent}%
              </span>
            </div>

            <div className="w-full rounded-full bg-border h-4 mb-2">
              <div
                className="h-4 rounded-full bg-primary transition-all duration-500"
                style={{ width: `${Math.min(progressData.progress_percent, 100)}%` }}
              />
            </div>

            <div className="flex justify-between text-xs text-text-muted dark:text-zinc-500">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card text-center">
              <div className="mb-3 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft-green/20 text-accent-green">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12h6m-3 3l3-3m-3 3l3-3m-3 3V7m0 0l-3 3m3-3l3 3"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-text-secondary dark:text-zinc-300 mb-1">
                Topics Completed
              </p>
              <p className="text-3xl font-bold text-accent-green dark:text-zinc-100">
                {progressData.topics_completed}
              </p>
            </div>

            <div className="card text-center">
              <div className="mb-3 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft-coral/20 text-accent-coral">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8c-2.21 0-4 1.79-4 4 0 .88.24 1.72.65 2.47l6.85-6.85C14.56 8.16 13.82 8 13 8z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 2a9 9 0 100 18 9 9 0 000-18z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-text-secondary dark:text-zinc-300 mb-1">
                Quiz Attempts
              </p>
              <p className="text-3xl font-bold text-accent-coral dark:text-zinc-100">
                {progressData.total_attempts}
              </p>
            </div>

            <div className="card text-center">
              <div className="mb-3 flex justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft-blue/20 text-accent-blue">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v6m2 2H9a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v6a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
              </div>
              <p className="text-sm text-text-secondary dark:text-zinc-300 mb-1">
                Current Goal
              </p>
              <p className="text-sm font-medium text-text-primary dark:text-zinc-200">
                {progressData.current_goal || "Set a learning goal!"}
              </p>
            </div>
          </div>

          {/* Motivational Message */}
          <div className="rounded-2xl bg-surface-secondary p-6 border border-border text-center">
            <div className="mb-4 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft-yellow/20 text-accent-yellow">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v1m0 16v1m-4-4h1m5-5h1m-1-4v1m-3 3v1"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3"
                    strokeWidth="2"
                  />
                </svg>
              </div>
            </div>
            <h3 className="text-xl font-bold text-text-primary dark:text-zinc-100 mb-2">
              Keep going!
            </h3>
            <p className="text-sm text-text-secondary dark:text-zinc-300">
              {progressData.progress_percent === 100
                ? "Amazing work! You've completed your learning journey. Time for a new challenge!"
                : progressData.progress_percent >= 50
                  ? "You're more than halfway there! Keep going and you'll reach your goal soon."
                  : "Every step counts! Consistency is the key to success."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
