"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { HistoryMenu } from "@/components/HistoryMenu";
import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";

interface QuizData {
  quiz_id: number;
  question: string;
  options: string[];
}

interface QuizResult {
  is_correct: boolean;
  correct_answer: string;
  explanation: string;
}

interface QuizHistoryItem {
  id: number;
  concept: string;
  question: string;
  correct_answer: string;
  user_answer: string;
  is_correct: boolean;
  explanation: string | null;
  created_at: string;
}

export default function Quiz() {
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  const [concept, setConcept] = useState("");
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [history, setHistory] = useState<QuizHistoryItem[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [historyItemToDelete, setHistoryItemToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchHistory = useCallback(async (token: string) => {
    setHistoryLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/quiz/history`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setHistory(data);
      }
    } catch {
      // ignore history fetch errors
    } finally {
      setHistoryLoading(false);
    }
  }, [API_URL]);

  const refreshHistory = () => {
    const token = localStorage.getItem("token");
    if (token) fetchHistory(token);
  };

  const handleDeleteClick = (historyId: number) => {
    setHistoryItemToDelete(historyId);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!historyItemToDelete) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    setIsDeleting(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/quiz/history/${historyItemToDelete}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        setHistory((prev) => prev.filter((item) => item.id !== historyItemToDelete));
      } else {
        const data = await response.json().catch(() => null);
        setError(data?.detail || "Failed to delete history item");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsDeleting(false);
      setDeleteModalOpen(false);
      setHistoryItemToDelete(null);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
    } else {
      (async () => {
        setHistoryLoading(true);
        try {
          const response = await fetch(`${API_URL}/api/quiz/history`, {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          if (response.ok) {
            const data = await response.json();
            setHistory(data);
          }
        } catch {
          // ignore history fetch errors
        } finally {
          setHistoryLoading(false);
        }
      })();
    }
  }, [router]);

  const handleGetQuiz = async () => {
    if (!concept.trim()) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    setIsLoading(true);
    setError("");
    setQuizData(null);
    setSelectedAnswer(null);
    setResult(null);

    try {
      const response = await fetch(`${API_URL}/api/quiz`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ concept }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.detail || "Failed to get quiz");
      } else {
        const data = await response.json();
        setQuizData(data);
        refreshHistory();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!quizData || !selectedAnswer) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/quiz/submit`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          quiz_id: quizData.quiz_id,
          selected_answer: selectedAnswer,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.detail || "Failed to submit answer");
      } else {
        const data = await response.json();
        setResult(data);
        refreshHistory();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleTryAnotherQuiz = () => {
    setQuizData(null);
    setConcept("");
    setSelectedAnswer(null);
    setResult(null);
  };

  const getOptionClass = (option: string) => {
    if (!result) {
      return selectedAnswer === option
        ? "border-primary bg-primary/10 text-text-primary"
        : "border-border bg-surface hover:border-primary hover:bg-surface-secondary";
    }

    if (option === result.correct_answer) {
      return "border-success bg-success/10 text-text-primary";
    }

    if (selectedAnswer === option && !result.is_correct) {
      return "border-error bg-error/10 text-text-primary";
    }

    return "border-border bg-surface-secondary text-text-muted";
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-text-primary">
      <div className="max-w-6xl mx-auto px-4 py-8 w-full">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft-coral/30 text-accent-coral">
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
                    d="M12 8c-2.21 0-4 1.79-4 4 0 .88.24 1.72.65 2.47l6.85-6.85C14.56 8.16 13.82 8 13 8z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 2a9 9 0 100 18 9 9 0 000-18z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-text-primary dark:text-zinc-100">
                  Interactive Quiz
                </h1>
                <p className="text-sm font-medium text-text-secondary dark:text-zinc-300">
                  Quizzes help verify your understanding of each concept.
                </p>
              </div>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-4 text-sm text-red-600 dark:text-red-400 mb-4">
                {error}
              </div>
            )}

            {/* Input for concept */}
            {!quizData && (
              <div className="mb-6">
                <div className="mb-6 flex justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-16 w-16 text-text-muted"
                    fill="none"
                    viewBox="0 0 64 64"
                  >
                    {/* Question mark bubble */}
                    <path
                      d="M22 18c3-2 7-3 11-3s8 1 11 3"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle
                      cx="32"
                      cy="34"
                      r="12"
                      fill="currentColor"
                      fillOpacity="0.1"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M32 26c-2.2 0-4 1.8-4 4h2c0-1.1.9-2 2-2s2 .9 2 2c0 1.7-1.3 2.5-2.5 3.5-.8.7-1.5 1.5-1.5 2.5v1"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      fill="none"
                    />
                    <circle
                      cx="30"
                      cy="42"
                      r="1"
                      fill="currentColor"
                    />
                    {/* Pencil */}
                    <rect
                      x="44"
                      y="26"
                      width="12"
                      height="3"
                      rx="1.5"
                      fill="currentColor"
                      fillOpacity="0.2"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <path
                      d="M56 26l-4 4-4-4 4-4z"
                      fill="currentColor"
                      fillOpacity="0.2"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    {/* Book */}
                    <rect
                      x="48"
                      y="38"
                      width="8"
                      height="6"
                      rx="1"
                      fill="currentColor"
                      fillOpacity="0.15"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                  </svg>
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter a concept (e.g., Gravity, Photosynthesis)"
                    value={concept}
                    onChange={(e) => setConcept(e.target.value)}
                    disabled={isLoading}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !isLoading && concept.trim()) {
                        handleGetQuiz();
                      }
                    }}
                     className="flex-1 rounded-lg border border-border bg-surface px-4 py-3 text-base text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-500 min-h-[48px] transition-colors"
                   />
                   <button
                     onClick={handleGetQuiz}
                     disabled={isLoading}
                     className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-6 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:translate-y-[-1px] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-sm"
                   >
                    {isLoading ? (
                      <LoadingSpinner size="h-4 w-4" />
                    ) : (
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
                          d="M12 4.5v15m7.5-7.5H4.5"
                        />
                      </svg>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* Quiz Question */}
            {quizData && (
              <div className="rounded-xl bg-surface p-6 shadow-sm border border-border">
                <h2 className="text-lg font-semibold text-text-primary dark:text-zinc-100 mb-4">
                  Question
                </h2>
                <p className="text-base text-text-primary dark:text-zinc-200 mb-6 leading-relaxed">
                  {quizData.question}
                </p>

                <div className="space-y-3 mb-6">
                  {quizData.options.map((option, index) => (
                    <label
                      key={index}
                      className="flex items-center gap-4 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="quiz-option"
                        value={option}
                        checked={selectedAnswer === option}
                        onChange={(e) => setSelectedAnswer(e.target.value)}
                        disabled={result !== null || isLoading}
                        className="h-5 w-5 text-primary border-border focus:ring-primary dark:border-zinc-600"
                      />
                      <span
                        className={
                          "flex-1 rounded-lg border px-4 py-3 text-sm transition-all duration-200 " +
                          getOptionClass(option) +
                          (selectedAnswer === option && !result
                            ? " scale-105"
                            : "")
                        }
                      >
                        {option}
                      </span>
                    </label>
                  ))}
                </div>

                {!result ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={!selectedAnswer || isLoading}
                    className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:translate-y-[-1px] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-sm"
                  >
                    {isLoading ? (
                      <>
                        <LoadingSpinner size="h-4 w-4" />
                        <span className="ml-2">Checking...</span>
                      </>
                    ) : (
                      "Check Answer"
                    )}
                  </button>
                ) : (
                  <div className="space-y-4 quiz-result-enter">
                    {result.is_correct ? (
                      <div className="rounded-lg bg-success/10 p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-success/20 text-success">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3 w-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                          <p className="text-sm font-semibold text-success">
                            Correct!
                          </p>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-accent-yellow"
                            fill="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path d="M12 2l2.9 5.8L20 9.3l-5 4.8L13.3 22 12 18.8 10.7 22 9 14l-5-4.8 5.1-.8z" />
                          </svg>
                        </div>
                            <p className="text-sm font-medium text-text-secondary dark:text-zinc-300 mt-1 quiz-explanation-enter">
                           {result.explanation}
                         </p>
                       </div>
                     ) : (
                      <div className="rounded-lg bg-error/10 p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-error/20 text-error">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-3 w-3"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2}
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </div>
                          <p className="text-sm font-semibold text-error">
                            Incorrect
                          </p>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-accent-blue"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9.663 17h.728c7.04 0 12.708-4.668 12.708-10.426 0-.728-.072-1.434-.21-2.108l-2.11-8.382a1 1 0 00-1.255-.71l-3.537 1.395a1 1 0 00-.633.66l-1.429 4.85a1 1 0 00-.231.863l1.056 3.43a1 1 0 01-.23.963l-1.245 1.245a1 1 0 01-2.2 0l-1.245-1.246a1 1 0 00-.23-.962l1.056-3.431a1 1 0 00-.231-.863L6.83 4.83a1 1 0 00-.633-.66l-3.537-1.395a1 1 0 00-1.255.71l-2.11 8.382c-.138.674-.21 1.38-.21 2.108 0 5.76 5.67 10.43 12.71 10.43z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 12v1m0 3h.01"
                            />
                          </svg>
                        </div>
                        <p className="text-sm font-medium text-text-secondary dark:text-zinc-300 mt-1">
                          The correct answer is:{" "}
                          <span className="font-semibold text-text-primary dark:text-zinc-200">
                            {result.correct_answer}
                          </span>
                        </p>
                         <p className="text-sm font-medium text-text-secondary dark:text-zinc-300 mt-2 quiz-explanation-enter">
                           {result.explanation}
                         </p>
                      </div>
                    )}
                    <button
                      onClick={handleTryAnotherQuiz}
                      className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:translate-y-[-1px] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
                    >
                      Try Another Quiz
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* History Sidebar */}
          <div className="w-80 flex-shrink-0">
            <div className="sticky top-8">
              <div className="rounded-xl bg-surface-secondary p-4 shadow-sm border border-border mb-4">
                <h2 className="text-sm font-semibold text-text-primary dark:text-zinc-100">
                  Quiz History
                </h2>
              </div>

              {historyLoading && (
                <div className="flex items-center justify-center py-6">
                  <LoadingSpinner size="h-4 w-4" />
                </div>
              )}

              {!historyLoading && history.length === 0 && (
                <div className="text-center py-6">
                  <p className="text-sm text-text-muted">
                    No history yet
                  </p>
                </div>
              )}

              {!historyLoading && history.length > 0 && (
                <div className="space-y-3 max-h-[calc(100vh-200px)] overflow-y-auto">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-lg bg-surface p-3 shadow-sm border border-border group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-sm font-medium text-text-primary dark:text-zinc-100">
                          {item.concept}
                        </h3>
                        <div className="flex items-center gap-2">
                          {item.is_correct ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-success/10 text-success">
                              Correct
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-error/10 text-error">
                              Incorrect
                            </span>
                          )}
                          <HistoryMenu historyId={item.id} onDelete={handleDeleteClick} />
                        </div>
                      </div>
                      <p className="text-xs text-text-secondary dark:text-zinc-300 mb-2 line-clamp-2">
                        {item.question}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-text-muted">
                          {new Date(item.created_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                        {item.explanation && (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-3 w-3 text-text-muted"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={1.5}
                          >
                            <circle
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              cx="12"
                              cy="12"
                              r="10"
                            />
                            <line
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              x1="12"
                              y1="16"
                              x2="12"
                              y2="12"
                            />
                            <line
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              x1="12"
                              y1="8"
                              x2="12.01"
                              y2="8"
                            />
                          </svg>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
               )}
             </div>
           </div>
        </div>
      </div>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => {
          if (!isDeleting) setDeleteModalOpen(false);
          setHistoryItemToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        title="Delete Quiz History?"
        message="This action cannot be undone. The saved quiz result will be permanently removed."
        disabled={isDeleting}
      />
    </div>
  );
}
