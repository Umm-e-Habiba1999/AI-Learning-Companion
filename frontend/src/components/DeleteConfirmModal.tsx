"use client";

import React from "react";

import { LoadingSpinner } from "./LoadingSpinner";

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message?: string;
  disabled?: boolean;
}

export function DeleteConfirmModal({ isOpen, onClose, onConfirm, title = "Delete Conversation?", message = "This action cannot be undone. All messages will be permanently removed.", disabled = false }: DeleteConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      <div
        className="rounded-xl bg-surface p-6 shadow-xl w-full max-w-sm mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100/20 text-red-500 mx-auto">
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
              d="M19 7l-.867 12.142a2 2 0 01-1.994 1.858H8.861a2 2 0 01-1.994-1.858L6 7m5 5v5m4-5v5M4 7h16m-2 0V4a1 1 0 00-1-1h-2a1 1 0 00-1 1v3m-4 0h.01"
            />
          </svg>
        </div>
        <h2 className="text-center text-lg font-semibold text-text-primary dark:text-zinc-100 mb-2">
          {title}
        </h2>
        <p className="text-center text-sm text-text-secondary dark:text-zinc-300 mb-6">
          {message}
        </p>
        <div className="flex gap-3 justify-end">
          <button
            onClick={disabled ? undefined : onClose}
            disabled={disabled}
            className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold text-text-secondary hover:bg-surface-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-wait"
          >
            Cancel
          </button>
          <button
            onClick={disabled ? undefined : onConfirm}
            disabled={disabled}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-wait"
          >
            {disabled ? (
              <LoadingSpinner size="h-3 w-3" />
            ) : (
              "Delete"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
