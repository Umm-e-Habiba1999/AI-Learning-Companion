"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MarkdownRenderer } from "@/components/MarkdownRenderer";
import { ConversationMenu } from "@/components/ConversationMenu";
import { DeleteConfirmModal } from "@/components/DeleteConfirmModal";
import { RenameConversationModal } from "@/components/RenameConversationModal";
import { LoadingSpinner } from "@/components/LoadingSpinner";

interface Message {
  role: "user" | "ai";
  content: string;
}

interface Conversation {
  id: number;
  title: string;
  created_at: string;
  updated_at: string;
}

interface ChatResponse {
  response: string;
  conversation_id: number;
  title: string;
}

interface ConversationDetail {
  id: number;
  title: string;
  created_at: string;
  updated_at: string;
  messages: { role: string; content: string; id: number; created_at: string }[];
}

function formatDate(dateString: string) {
  const normalized = dateString.replace(" ", "T");
  const hasTimezone = /Z$|[+-]\d{2}:?\d{2}$/.test(normalized);
  const date = new Date(hasTimezone ? normalized : normalized + "Z");

  const now = new Date();
  const diffTime = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true });
  } else if (diffDays === 1) {
    return "Yesterday";
  } else if (date.getFullYear() === now.getFullYear()) {
    return date.toLocaleDateString([], { month: "short", day: "numeric" });
  } else {
    return date.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
  }
}

export default function Chat() {
  const router = useRouter();
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversationId, setSelectedConversationId] = useState<number | null>(null);
  const [conversationsLoading, setConversationsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [conversationToDelete, setConversationToDelete] = useState<number | null>(null);
  const [renameModalOpen, setRenameModalOpen] = useState(false);
  const [conversationToRename, setConversationToRename] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      router.replace("/login");
    }
  }, [router]);

  const fetchConversations = useCallback(async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    setConversationsLoading(true);
    try {
      const response = await fetch(`${API_URL}/api/chat/conversations`, {
        headers: {
          Authorization: "Bearer " + token,
        },
      });
      if (response.ok) {
        const data: Conversation[] = await response.json();
        setConversations(data);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setConversationsLoading(false);
    }
  }, [API_URL]);

  useEffect(() => {
    const load = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      setConversationsLoading(true);
      try {
        const response = await fetch(`${API_URL}/api/chat/conversations`, {
          headers: {
            Authorization: "Bearer " + token,
          },
        });
        if (response.ok) {
          const data: Conversation[] = await response.json();
          setConversations(data);
        }
      } catch {
        setError("Network error. Please try again.");
      } finally {
        setConversationsLoading(false);
      }
    };
    load();
  }, [API_URL]);

  const loadConversation = async (conversationId: number) => {
    const token = localStorage.getItem("token");
    if (!token) return;

    setSelectedConversationId(conversationId);
    setMessages([]);
    setInputValue("");
    setError("");
    setSidebarOpen(false);

    try {
      const response = await fetch(`${API_URL}/api/chat/conversations/${conversationId}`, {
        headers: {
          Authorization: "Bearer " + token,
        },
      });
      if (response.ok) {
        const data: ConversationDetail = await response.json();
        const formattedMessages: Message[] = data.messages.map((msg) => ({
          role: msg.role === "user" ? "user" : "ai",
          content: msg.content,
        }));
        setMessages(formattedMessages);
      } else {
        const data = await response.json().catch(() => null);
        setError(data?.detail || "Failed to load conversation");
      }
    } catch {
      setError("Network error. Please try again.");
    }
  };

  const handleNewChat = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    setSelectedConversationId(null);
    setMessages([]);
    setError("");
    setInputValue("");
    setSidebarOpen(false);

    try {
      const response = await fetch(`${API_URL}/api/chat/conversations`, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + token,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setSelectedConversationId(data.id);
        await fetchConversations();
      }
    } catch {
      setError("Network error. Please try again.");
    }
  };

  const handleRenameClick = (conversationId: number) => {
    setConversationToRename(conversationId);
    setRenameModalOpen(true);
  };

  const handleRenameSave = async (title: string) => {
    if (!conversationToRename) return;
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch(`${API_URL}/api/chat/conversations/${conversationToRename}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({ title }),
      });
      if (response.ok) {
        setConversations((prev) =>
          prev.map((c) =>
            c.id === conversationToRename ? { ...c, title } : c
          )
        );
      } else {
        const data = await response.json().catch(() => null);
        setError(data?.detail || "Failed to rename conversation");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setRenameModalOpen(false);
      setConversationToRename(null);
    }
  };

  const handleDeleteClick = (conversationId: number) => {
    setConversationToDelete(conversationId);
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!conversationToDelete) return;
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await fetch(`${API_URL}/api/chat/conversations/${conversationToDelete}`, {
        method: "DELETE",
        headers: {
          Authorization: "Bearer " + token,
        },
      });
      if (response.ok) {
        if (selectedConversationId === conversationToDelete) {
          setSelectedConversationId(null);
          setMessages([]);
          setInputValue("");
        }
        setConversations((prev) => prev.filter((c) => c.id !== conversationToDelete));
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setDeleteModalOpen(false);
      setConversationToDelete(null);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    const userMessage = inputValue;
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setInputValue("");
    setIsLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + token,
        },
        body: JSON.stringify({
          conversation_id: selectedConversationId,
          message: userMessage,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.detail || "Failed to get response from AI");
      } else {
        const data: ChatResponse = await response.json();
        setMessages((prev) => [...prev, { role: "ai", content: data.response }]);
        if (!selectedConversationId) {
          setSelectedConversationId(data.conversation_id);
          await fetchConversations();
        }
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollTo({
      top: messagesEndRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  const sidebarClassName =
    "fixed inset-y-0 left-0 z-40 w-72 flex flex-col bg-surface border-r border-border shadow-lg transition-transform duration-300 ease-in-out " +
    "sm:relative sm:translate-x-0 " +
    (sidebarOpen ? "translate-x-0" : "-translate-x-full sm:translate-x-0");

return (
    <div className="flex flex-col h-full min-h-0 w-full bg-background text-text-primary">
      <div className="flex-1 min-h-0 flex flex-col max-w-7xl mx-auto w-full px-4">
        <div className="flex flex-1 w-full gap-2">
          {sidebarOpen && (
            <div
              className="fixed inset-0 z-30 bg-black/30 sm:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          <div className={sidebarClassName}>
            <div className="p-4 border-b border-border">
              <button
                onClick={handleNewChat}
                className="w-full inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:translate-y-[-1px] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 mr-2"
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
                New Chat
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto py-2">
              {conversationsLoading ? (
                <div className="p-4 text-center">
                  <LoadingSpinner size="h-4 w-4" />
                </div>
              ) : conversations.length === 0 ? (
                <div className="p-6 text-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="mx-auto h-8 w-8 text-text-muted mb-3"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-.01"
                    />
                  </svg>
                  <p className="text-sm font-medium text-text-secondary mb-1">
                    No conversations yet.
                  </p>
                  <p className="text-xs text-text-muted">
                    Start a new chat to begin learning.
                  </p>
                </div>
              ) : (
                <div className="py-1">
                  {conversations.map((conv) => (
                    <div
                      key={conv.id}
                      onClick={() => loadConversation(conv.id)}
                      className={
                        selectedConversationId === conv.id
                          ? "group relative flex items-center justify-between cursor-pointer rounded-xl mx-2 my-1 px-3 py-2.5 text-sm bg-surface-secondary text-primary border-l-2 border-primary"
                          : "group relative flex items-center justify-between cursor-pointer rounded-xl mx-2 my-1 px-3 py-2.5 text-sm text-text-secondary hover:bg-surface-secondary hover:text-text-primary transition-all duration-200"
                      }
                    >
                      <div className="flex-1 min-w-0">
                        <span className="block truncate font-medium">
                          {conv.title}
                        </span>
                        <span className="text-xs opacity-75 mt-0.5">
                          {formatDate(conv.created_at)}
                        </span>
                      </div>
                      <div className="ml-2 flex-shrink-0">
                        <ConversationMenu
                          conversationId={conv.id}
                          onRename={handleRenameClick}
                          onDelete={handleDeleteClick}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex-1 flex flex-col min-h-0 py-4">
            <div className="mb-4">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="sm:hidden rounded-lg p-2 text-text-secondary hover:bg-surface-secondary hover:text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  aria-label={sidebarOpen ? "Close conversations" : "Open conversations"}
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d={sidebarOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                    />
                  </svg>
                </button>
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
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
                        d="M9.172 16.172a2.001 2.001 0 012.828 0l.708.708a2 2 0 01.413.627l1.2 2.4a.5.5 0 00.182.182l.4.2a1 1 0 00.75-.124l1.2-1.2a1 1 0 00.25-.66V10a2 2 0 00-2-2H9a2 2 0 00-2 2v1a2 2 0 002 2h1z"
                        />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8V7a5 5 0 00-10 0v1"
                      />
                    </svg>
                  </div>
                  <h1 className="text-2xl font-bold text-text-primary dark:text-zinc-100">
                    AI Teacher
                  </h1>
                </div>
              </div>
                <p className="mt-1 text-sm font-medium text-text-secondary dark:text-zinc-300">
                  Ask me anything about your learning topics.
                </p>
            </div>

            {error && (
              <div className="rounded-lg bg-red-50 dark:bg-red-900/20 p-4 text-sm text-red-600 dark:text-red-400 mb-4">
                {error}
              </div>
            )}

            <div
              ref={messagesEndRef}
              className="rounded-2xl bg-surface p-6 mb-4 shadow-sm border border-border flex-1 min-h-0 overflow-y-auto scroll-smooth"
            >
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-8 w-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9.172 16.172a2.001 2.001 0 012.828 0l.708.708a2 2 0 01.413.627l1.2 2.4a.5.5 0 00.182.182l.4.2a1 1 0 00.75-.124l1.2-1.2a1 1 0 00.25-.66V10a2 2 0 00-2-2H9a2 2 0 00-2 2v1a2 2 0 002 2h1z"
                        />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17 8V7a5 5 0 00-10 0v1"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary dark:text-zinc-100 mb-2">
                    Welcome back!
                  </h3>
                  <p className="text-sm font-medium text-text-secondary dark:text-zinc-300 max-w-sm">
                    I&apos;m your AI Teacher. I can help you understand any topic by
                    explaining it in simple terms with real-life examples.
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {messages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {msg.role === "ai" ? (
                        <div className="max-w-[80%]">
                          <div className="rounded-2xl rounded-bl-md bg-surface-secondary p-5 text-base text-text-primary">
                            <div className="prose-sm max-w-none dark:prose-invert">
                              <MarkdownRenderer content={msg.content} />
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="max-w-[80%]">
                          <div className="rounded-2xl rounded-br-md bg-primary text-white p-5 text-sm">
                            <p className="leading-relaxed">{msg.content}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex">
                  <div className="max-w-[80%]">
                    <div className="rounded-2xl rounded-bl-md bg-surface-secondary p-5 flex items-center gap-3 text-base text-text-secondary">
                      <div className="flex-shrink-0">
                        <LoadingSpinner size="h-4 w-4" />
                      </div>
                      <span>AI Teacher is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <textarea
                placeholder="Type your message..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                disabled={isLoading}
                rows={1}
                className="flex-1 rounded-lg border border-border bg-surface px-4 py-3 text-base text-text-primary placeholder:text-text-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100 dark:placeholder:text-zinc-500 resize-none min-h-[48px] max-h-32"
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading}
                className="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:translate-y-[-1px] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-sm"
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
                      d="M12 19l9-7-9-7-9 7 9 7z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 19V5"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <DeleteConfirmModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleDeleteConfirm}
      />

      <RenameConversationModal
        key={conversationToRename ? "rename-" + conversationToRename : "closed"}
        isOpen={renameModalOpen}
        onClose={() => setRenameModalOpen(false)}
        onSave={handleRenameSave}
        currentTitle={
          conversationToRename
            ? conversations.find((c) => c.id === conversationToRename)?.title
            : undefined
        }
      />
    </div>
  );
}
