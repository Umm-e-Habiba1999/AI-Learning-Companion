"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export function NavigationBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [hasToken, setHasToken] = useState(false);
  const tokenRef = useRef(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  useEffect(() => {
    const token = typeof window !== "undefined" && localStorage.getItem("token");
    const has = !!token;
    if (has === tokenRef.current) return;
    tokenRef.current = has;
    setHasToken(has);
    const email =
      typeof window !== "undefined" ? localStorage.getItem("userEmail") ?? "" : "";
    const name =
      typeof window !== "undefined" ? localStorage.getItem("userName") ?? "" : "";
    setUserEmail(email);
    setUserName(name);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userName");
    router.replace("/login");
  };

  const navLinks = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "AI Teacher", path: "/chat" },
    { label: "Examples", path: "/examples" },
    { label: "Quiz", path: "/quiz" },
    { label: "Progress", path: "/progress" },
  ];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path: string) => {
    if (path === "/chat" && pathname === "/chat") return true;
    return pathname === path;
  };

  return (
    <header className="border-b border-border bg-primary shadow-sm">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="/images/h-logo.png"
              alt="HabitechAI"
              className="h-10 w-auto cursor-pointer object-contain"
              onClick={() => router.push("/dashboard")}
            />
            <span className="text-2xl font-extrabold tracking-tight text-[#1d4ed8]">
              HabitechAI
            </span>
          </div>

          {hasToken && (
            <>
              <nav className="hidden sm:flex sm:items-center sm:gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.path}
                    onClick={() => router.push(link.path)}
                    className={
                      "rounded-lg px-4 py-2 text-base font-semibold transition-all duration-200 " +
                      (isActive(link.path)
                        ? "bg-white/20 text-white"
                        : "text-white/90 hover:bg-white/10 hover:text-white")
                    }
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </>
          )}

          {hasToken && (
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="sm:hidden rounded-lg p-2 text-white/85 hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-white/30"
                aria-label="Toggle menu"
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
                    d={
                      mobileMenuOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </button>
              <div className="hidden sm:flex sm:items-center sm:gap-3">
                <div className="relative" ref={profileRef}>
                  <button
                    onClick={() => setProfileOpen(!profileOpen)}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/30"
                    aria-label="User menu"
                    aria-expanded={profileOpen}
                  >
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
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </button>
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className={
                      "absolute right-0 top-full mt-1 w-48 rounded-xl bg-surface shadow-lg ring-1 ring-border py-1.5 origin-top-right transition-all duration-150 ease-out" +
                      (profileOpen
                        ? " opacity-100 scale-100 pointer-events-auto"
                        : " opacity-0 scale-95 pointer-events-none")
                    }
                  >
                    <div className="px-4 py-2.5">
                      <p className="text-sm font-semibold text-text-primary dark:text-zinc-100 truncate">
                        {userName ||
                          (userEmail ? userEmail.split("@")[0] : "User")}
                      </p>
                      {userEmail ? (
                        <p className="text-xs text-text-secondary dark:text-zinc-400 truncate">
                          {userEmail}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleLogout}
                  className="rounded-lg bg-white/20 px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-white/30 focus:outline-none focus:ring-2 focus:ring-white/30"
                >
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        {hasToken && (
          <div
            className={
              "sm:hidden overflow-hidden transition-all duration-200 ease-in-out " +
              (mobileMenuOpen ? "max-h-64 pb-2" : "max-h-0")
            }
          >
            <div className="flex flex-col gap-1 pt-2">
              {navLinks.map((link) => (
                <button
                  key={link.path}
                  onClick={() => {
                    router.push(link.path);
                    setMobileMenuOpen(false);
                  }}
                  className={
                    "rounded-lg px-4 py-2.5 text-base font-semibold text-left " +
                    (isActive(link.path)
                      ? "bg-white/20 text-white"
                      : "text-white/90 hover:bg-white/10 hover:text-white")
                  }
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={handleLogout}
                className="rounded-lg px-4 py-2.5 text-base font-semibold text-left text-white/90 hover:bg-white/10 hover:text-white"
              >
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
