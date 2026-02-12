"use client"

import { cn } from "@/lib/utils"

export function ProgressRing({
  completed,
  total,
  className,
}: {
  completed: number
  total: number
  className?: string
}) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100)
  const circumference = 2 * Math.PI * 42
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg width="120" height="120" viewBox="0 0 100 100" className="-rotate-90">
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-secondary"
        />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-primary transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-extrabold text-foreground">{percentage}%</span>
        <span className="text-xs font-bold text-muted-foreground">done</span>
      </div>
    </div>
  )
}
