"use client";

import React, { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by only rendering after mount
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button 
        aria-label="Toggle Theme Placeholder" 
        className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.08] bg-white/50 dark:bg-zinc-900/50 text-slate-400 ${className}`}
      >
        <span className="sr-only">Toggle Theme</span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
      className={`relative inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 dark:border-white/[0.08] bg-white/50 dark:bg-zinc-900/50 text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/[0.05] hover:text-slate-900 dark:hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 overflow-hidden ${className}`}
    >
      <div className="relative flex h-full w-full items-center justify-center">
        <Sun 
          className={`absolute h-4 w-4 transition-all duration-300 ease-in-out ${
            theme === "dark" 
              ? "rotate-0 opacity-100 scale-100" 
              : "rotate-90 opacity-0 scale-50"
          }`} 
        />
        <Moon 
          className={`absolute h-4 w-4 transition-all duration-300 ease-in-out ${
            theme === "light" 
              ? "rotate-0 opacity-100 scale-100" 
              : "-rotate-90 opacity-0 scale-50"
          }`} 
        />
      </div>
    </button>
  );
}
