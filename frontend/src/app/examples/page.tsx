"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { HistoryMenu } from "@/components/HistoryMenu";
import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";

interface ExampleHistoryItem {
  id: number;
  concept: string;
  examples: string[];
  created_at: string;
}

export default function Examples() {
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  const [concept, setConcept] = useState("");
  const [examples, setExamples] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const [history, setHistory] = useState<ExampleHistoryItem[]>([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [historyItemToDelete, setHistoryItemToDelete] = useState<number | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchHistory = useCallback(async (token: string) => {
    setHistoryLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/examples/history`, {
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
      const response = await fetch(`${API_URL}/api/examples/history/${historyItemToDelete}`, {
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
          const response = await fetch(`${API_URL}/api/examples/history`, {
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

  const handleGetExamples = async () => {
    if (!concept.trim()) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    setIsLoading(true);
    setError("");
    setExamples([]);

    try {
      const response = await fetch(`${API_URL}/api/examples`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ concept }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.detail || "Failed to get examples");
      } else {
        const data = await response.json();
        setExamples(data.examples || []);
        refreshHistory();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-text-primary">
      <div className="max-w-6xl mx-auto px-4 py-8 w-full">
        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="mb-8">
              <div className="mb-2 flex items-center gap-3">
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
                      d="M12 6.257v11.496m-3-3 3 3 3-3"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 2a9 9 0 100 18 9 9 0 000-18z"
                    />
                  </svg>
                </div>
                <h1 className="text-2xl font-bold text-text-primary dark:text-zinc-100">
                  Daily-Life Examples
                </h1>
              </div>
                <p className="text-sm font-medium text-text-secondary dark:text-zinc-300">
                  Concepts are easier to understand through real-life situations. Enter a
                  topic and discover how it appears in everyday life.
                </p>
            </div>

            <div className="mb-6 flex gap-3">
              <input
                type="text"
                placeholder="Enter a concept (e.g., Gravity, Photosynthesis)"
                value={concept}
                onChange={(e) => setConcept(e.target.value)}
                disabled={isLoading}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !isLoading && concept.trim()) {
                    handleGetExamples();
                  }
                }}
                className="flex-1 rounded-lg border border-border bg-surface px-4 py-3 text-base text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-500 min-h-[48px] transition-colors"
              />
              <button
                onClick={handleGetExamples}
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
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                )}
              </button>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-4 text-sm text-red-600 dark:text-red-400 mb-4">
                {error}
              </div>
            )}

            {isLoading && (
              <div className="rounded-xl bg-surface p-6 shadow-sm border border-border">
                <div className="flex items-center gap-3">
                  <LoadingSpinner size="h-4 w-4" />
                  <span className="text-sm text-text-secondary dark:text-zinc-300">
                    Finding relatable examples...
                  </span>
                </div>
              </div>
            )}

            {examples.length === 0 && !isLoading && !error && (
              <div className="text-center py-12">
                <div className="mb-4 flex justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-20 w-20 text-text-muted"
                    fill="none"
                    viewBox="0 0 64 64"
                  >
                    {/* Lightbulb body */}
                    <path
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M32 8v12"
                    />
                    <path
                      d="M32 26c-6.6 0-12 5.4-12 12 0 4.2 2.2 7.9 5.5 10 .8.5 1.5 1.4 1.5 2.4v2h22v-2c0-.9.7-1.9 1.5-2.4 3.3-2.1 5.5-5.8 5.5-10 0-6.6-5.4-12-12-12z"
                      fill="currentColor"
                      fillOpacity="0.1"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    {/* Everyday objects: book, cup, clock */}
                    <rect
                      x="20"
                      y="44"
                      width="6"
                      height="4"
                      rx="0.5"
                      fill="currentColor"
                      fillOpacity="0.15"
                      stroke="currentColor"
                      strokeWidth="1"
                    />
                    <circle
                      cx="48"
                      cy="42"
                      r="2.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M44 42a4 4 0 0 1 8 0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    {/* Clock center */}
                    <circle
                      cx="48"
                      cy="42"
                      r="0.8"
                      fill="currentColor"
                    />
                    {/* Idea sparkles */}
                    <circle cx="18" cy="22" r="1.2" fill="currentColor" fillOpacity="0.25" />
                    <circle cx="46" cy="18" r="1" fill="currentColor" fillOpacity="0.25" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-text-secondary dark:text-zinc-300">
                  Enter a concept to see daily-life examples.
                </p>
              </div>
            )}

            {examples.length > 0 && (
              <div className="space-y-4">
                {examples.map((example, index) => (
                  <div
                    key={index}
                    className={
                      "rounded-xl bg-surface p-6 shadow-sm border border-border transition-all duration-200 hover:translate-y-[-1px] hover:shadow-md example-enter" +
                      (index === 0 ? " example-enter-delay-1" :
                       index === 1 ? " example-enter-delay-2" :
                       " example-enter-delay-3")
                    }
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent-soft-blue/30 text-accent-blue">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 12h6m-6 0l3-3m-3 3l3 3"
                            />
                          </svg>
                        </div>
                      </div>
                      <p className="text-base text-text-primary dark:text-zinc-200 leading-relaxed flex-1">
                        {example}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* History Sidebar */}
          <div className="w-80 flex-shrink-0">
            <div className="sticky top-8">
              <div className="rounded-xl bg-surface-secondary p-4 shadow-sm border border-border mb-4">
                <h2 className="text-sm font-semibold text-text-primary dark:text-zinc-100 mb-2">
                  Examples History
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
                           <span className="text-xs text-text-muted">
                             {new Date(item.created_at).toLocaleDateString("en-US", {
                               month: "short",
                               day: "numeric",
                             })}
                           </span>
                           <HistoryMenu historyId={item.id} onDelete={handleDeleteClick} />
                         </div>
                       </div>
                       <ul className="list-decimal list-inside space-y-1">
                         {item.examples.map((ex, i) => (
                           <li
                             key={i}
                             className="text-xs text-text-secondary dark:text-zinc-300"
                           >
                             {ex}
                           </li>
                         ))}
                       </ul>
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
        title="Delete Example History?"
        message="This action cannot be undone. The saved examples will be permanently removed."
        disabled={isDeleting}
      />
    </div>
  );
}
