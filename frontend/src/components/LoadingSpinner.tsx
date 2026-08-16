"use client";

import React from "react";

export function LoadingSpinner({ size = "h-5 w-5" }: { size?: string }) {
  return (
    <svg
      className={`animate-spin ${size} border-2 border-current border-t-transparent rounded-full`}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.074 1.74 5.68 4.318 6.875l-.756.65A7.97 7.97 0 010 12H4z"
      />
    </svg>
  );
}
