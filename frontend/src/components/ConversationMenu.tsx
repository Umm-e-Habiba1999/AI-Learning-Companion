"use client";

import React, { useRef, useEffect } from "react";

interface ConversationMenuProps {
  conversationId: number;
  onRename: (conversationId: number) => void;
  onDelete: (conversationId: number) => void;
}

export function ConversationMenu({ conversationId, onRename, onDelete }: ConversationMenuProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={menuRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="rounded-full p-1 text-text-muted hover:bg-surface-secondary hover:text-text-primary dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200 opacity-0 group-hover:opacity-100 transition-all duration-150 focus:outline-none focus:ring-1 focus:ring-primary focus:ring-offset-2"
        aria-label="Conversation menu"
        aria-expanded={isOpen}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M10 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3ZM10 8.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm0 4.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" />
        </svg>
      </button>

      <div
        onClick={(e) => e.stopPropagation()}
        className={
          "absolute right-0 mt-1 w-40 rounded-lg bg-surface shadow-lg ring-1 ring-border z-50 py-1 origin-top-right transition-all duration-150 ease-out" +
          (isOpen
            ? " opacity-100 scale-100 pointer-events-auto"
            : " opacity-0 scale-95 pointer-events-none")
        }
      >
        <button
          onClick={() => {
            setIsOpen(false);
            onRename(conversationId);
          }}
          className="w-full px-3 py-2 text-left text-sm text-text-secondary hover:bg-surface-secondary dark:text-zinc-300 dark:hover:bg-zinc-800 focus:outline-none focus:bg-surface-secondary"
        >
          Rename
        </button>
        <button
          onClick={() => {
            setIsOpen(false);
            onDelete(conversationId);
          }}
          className="w-full px-3 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-surface-secondary focus:outline-none focus:bg-surface-secondary"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
