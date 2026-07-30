"use client";

import React from 'react'
import { useRouter } from 'next/navigation'

export function NavigationBar() {
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('token')
    router.push('/login')
  }

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

  return (
    <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50">
              AI Learning Companion
            </h1>
          </div>
          {token && (
            <button
              onClick={handleLogout}
              className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Logout
            </button>
          )}
        </div>
      </div>
    </header>
  )
}