"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { LoadingSpinner } from "@/components/LoadingSpinner";

interface ProgressData {
  progress_percent: number;
  topics_completed: number;
  total_attempts: number;
  current_goal: string;
}

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  delayClass?: string;
}

function FeatureCard({ title, description, icon, path, delayClass = "" }: FeatureCardProps) {
  const router = useRouter();
  return (
    <div
      onClick={() => router.push(path)}
      className={`group relative flex flex-col overflow-hidden rounded-2xl bg-surface p-6 shadow-sm border border-border transition-all duration-200 hover:translate-y-[-4px] hover:shadow-md cursor-pointer ${delayClass}`}
    >
      <div className="relative mb-6 h-40 w-40 shrink-0 rounded-2xl bg-primary/5">
        {icon}
      </div>
      <h2 className="text-xl font-semibold text-text-primary dark:text-zinc-100 mb-2">
        {title}
      </h2>
      <p className="text-base text-text-secondary dark:text-zinc-300 mb-4 flex-1">
        {description}
      </p>
      <button
        onClick={(e) => {
          e.stopPropagation();
          router.push(path);
        }}
        className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
      >
        Go to {title.split(" ")[0]}
      </button>
    </div>
  );
}

function StatCardRow({
  label,
  value,
  icon,
  valueColor = "text-primary",
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  valueColor?: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-surface p-5 shadow-sm border border-border">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/5">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-base font-medium text-text-secondary dark:text-zinc-300 mb-1">
          {label}
        </p>
        <p className={`text-3xl font-bold ${valueColor} dark:text-zinc-100`}>
          {value}
        </p>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  const [progressData, setProgressData] = useState<ProgressData | null>(null);
  const [progressLoading, setProgressLoading] = useState(true);
  const [progressError, setProgressError] = useState<string | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
      return;
    }

    const fetchProgress = async () => {
      try {
        const response = await fetch(`${API_URL}/api/progress`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          const data = await response.json().catch(() => null);
          setProgressError(data?.detail || "Failed to load progress");
        } else {
          const data = await response.json();
          setProgressData(data);
        }
      } catch {
        setProgressError("Network error. Please try again.");
      } finally {
        setProgressLoading(false);
      }
    };

    fetchProgress();
  }, [API_URL, router]);

  const isNewUser =
    !progressLoading &&
    !progressError &&
    progressData != null &&
    progressData.total_attempts === 0 &&
    progressData.topics_completed === 0 &&
    progressData.progress_percent === 0;

  return (
    <div className="flex flex-col min-h-screen bg-background text-text-primary">
      <div className="mx-auto max-w-7xl px-4 py-10 w-full">
        {/* Welcome Section */}
        <div
          className="mb-10 overflow-hidden rounded-3xl bg-surface p-8 shadow-sm border border-border dashboard-enter dashboard-enter-delay-1"
        >
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="mb-3 flex justify-center lg:justify-start">
                <img
                  src="/images/h-logo.png"
                  alt="HabitechAI"
                  className="h-14 w-14 rounded-xl object-contain"
                />
              </div>
              <h1 className="text-4xl font-bold text-text-primary dark:text-zinc-100 mb-3">
                {isNewUser ? "Start Your Learning Journey!" : "Welcome back!"}
              </h1>
              {isNewUser ? (
                <p className="text-base font-medium text-text-secondary dark:text-zinc-300">
                  Let&apos;s begin learning something new today.
                </p>
              ) : (
                <>
                  <p className="text-base font-semibold text-text-secondary dark:text-zinc-300 mb-2">
                    Ready to continue your learning journey today?
                  </p>
                  <p className="text-base font-medium text-text-secondary dark:text-zinc-300">
                    Let&apos;s make learning simple and fun!
                  </p>
                </>
              )}
            </div>
            <div className="flex-shrink-0">
              <div className="mascot-float">
                <div className="relative h-44 w-44">
                  <Image
                    src={isNewUser ? "/images/start-journey.png" : "/images/welcome-back.png"}
                    alt={isNewUser ? "Start your learning journey illustration" : "Welcome back illustration"}
                    fill
                    sizes="200px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 dashboard-enter dashboard-enter-delay-2">
          <FeatureCard
            title="AI Teacher"
            description="Learn with simple explanations like a real teacher."
            path="/chat"
            delayClass="dashboard-enter dashboard-enter-delay-6"
            icon={
              <Image
                src="/images/female-ai-teacher-final.png"
                alt=""
                fill
                sizes="160px"
                className="object-contain"
              />
            }
          />
          <FeatureCard
            title="Daily-Life Examples"
            description="See how concepts apply in real-world situations."
            path="/examples"
            delayClass="dashboard-enter dashboard-enter-delay-7"
            icon={
              <Image
                src="/images/dailylife-example.png"
                alt=""
                fill
                sizes="160px"
                className="object-contain"
              />
            }
          />
          <FeatureCard
            title="Interactive Quiz"
            description="Practice concepts through engaging quizzes."
            path="/quiz"
            delayClass="dashboard-enter dashboard-enter-delay-8"
            icon={
              <Image
                src="/images/interactive-quize.png"
                alt=""
                fill
                sizes="160px"
                className="object-contain"
              />
            }
          />
          <FeatureCard
            title="Learning Progress"
            description="Track your learning journey step by step."
            path="/progress"
            delayClass="dashboard-enter dashboard-enter-delay-9"
            icon={
              <Image
                src="/images/learning progress.png"
                alt=""
                fill
                sizes="160px"
                className="object-contain"
              />
            }
          />
        </div>

        {/* Learning Journey Section */}
        <div className="mb-10 dashboard-enter dashboard-enter-delay-3">
          <h2 className="text-2xl font-bold text-text-primary dark:text-zinc-100 mb-6">
            Your Learning Journey
          </h2>

          {progressLoading ? (
            <div className="rounded-2xl bg-surface p-6 shadow-sm border border-border">
              <div className="flex items-center gap-3">
                <LoadingSpinner size="h-4 w-4" />
                <span className="text-sm font-medium text-text-secondary dark:text-zinc-300">
                  Loading your progress...
                </span>
              </div>
            </div>
          ) : progressError ? (
            <div className="rounded-2xl bg-surface p-6 shadow-sm border border-border">
              <p className="text-sm font-medium text-text-secondary dark:text-zinc-300">
                Progress data will appear here once you start learning.
              </p>
            </div>
          ) : progressData && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <StatCardRow
                label="Overall Progress"
                value={`${progressData.progress_percent}%`}
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-primary"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9.674 18.391c.595-.595.945-.587.945-.587l.014-.014A.5.5 0 0110 17.25v1a.75.75 0 001.5 0V13a.5.5 0 01.5-.5h1a.75.75 0 000-1.5h-1a.5.5 0 01-.5-.5v-1a.75.75 0 00-1.5 0v1.25a.5.5 0 01-.5.5h-1a.5.5 0 01-.5-.5v-1a.75.75 0 00-1.5 0V8a.75.75 0 001.5 0Z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 2.25c-.414 0-.75.336-.75.75v2.5a.75.75 0 001.5 0V3a.75.75 0 00-.75-.75z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6.343 6.343a.75.75 0 011.06 0L9 8a.75.75 0 01-1.5 0L5.28 7.4a.75.75 0 010-1.06z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M18.366 5.758a.75.75 0 010 1.06l-1.657 1.657a.75.75 0 11-1.06-1.06l1.657-1.657a.75.75 0 011.06 0z"
                    />
                  </svg>
                }
                valueColor="text-primary"
              />
              <StatCardRow
                label="Topics Completed"
                value={progressData.topics_completed}
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-accent-green"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M9 12l2 2 4-4m0 0l-4-4m4 4l-4 4m0 0v4"
                    />
                  </svg>
                }
                valueColor="text-accent-green"
              />
              <StatCardRow
                label="Quiz Attempts"
                value={progressData.total_attempts}
                icon={
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6 text-accent-lavender"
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
                }
                valueColor="text-accent-lavender"
              />
            </div>
          )}

          {progressData?.current_goal && !progressLoading && !progressError && (
            <div className="mt-6 rounded-2xl bg-surface-secondary p-6 shadow-sm border border-border">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent-soft-yellow/30">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 text-accent-yellow"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9V5a2 2 0 00-2-2H7a2 2 0 000 4h2a2 2 0 002 2v1"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4 L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-text-secondary dark:text-zinc-300">
                    Current Goal
                  </p>
                  <p className="text-base text-text-primary dark:text-zinc-200 mt-1 font-medium">
                    {progressData.current_goal}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Motivational Section */}
        <div className="rounded-3xl bg-surface-secondary p-8 shadow-sm border border-border text-center dashboard-enter dashboard-enter-delay-4">
          <div className="mb-4 flex justify-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft-lavender/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-accent-lavender"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.674 18.391c.595-.595.945-.587.945-.587l.014-.014A.5.5 0 0110 17.25v1a.75.75 0 001.5 0V13a.5.5 0 01.5-.5h1a.75.75 0 000-1.5h-1a.5.5 0 01-.5-.5v-1a.75.75 0 00-1.5 0v1.25a.5.5 0 01-.5.5h-1a.5.5 0 01-.5-.5v-1a.75.75 0 00-1.5 0V8a.75.75 0 001.5 0Z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 2.25c-.414 0-.75.336-.75.75v2.5a.75.75 0 001.5 0V3a.75.75 0 00-.75-.75z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6.343 6.343a.75.75 0 011.06 0L9 8a.75.75 0 11-1.5 0L5.28 7.4a.75.75 0 010-1.06z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M18.366 5.758a.75.75 0 010 1.06l-1.657 1.657a.75.75 0 11-1.06-1.06l1.657-1.657a.75.75 0 011.06 0z"
                />
              </svg>
            </div>
          </div>
          <h3 className="text-xl font-bold text-text-primary dark:text-zinc-100 mb-2">
            Keep going!
          </h3>
          <p className="text-sm font-medium text-text-secondary dark:text-zinc-300">
            Consistency is the key to success. Every question you answer and every
            concept you explore brings you closer to mastery.
          </p>
        </div>
      </div>
    </div>
  );
}
