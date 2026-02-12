"use client"

import { Star } from "lucide-react"

export function StarCounter({ count }: { count: number }) {
  return (
    <div className="flex items-center gap-2 rounded-full bg-[var(--color-fun-yellow)] px-4 py-2 shadow-md">
      <Star className="size-6 fill-[var(--color-fun-orange)] text-[var(--color-fun-orange)]" />
      <span className="text-xl font-extrabold text-foreground tabular-nums">
        {count}
      </span>
      <span className="text-sm font-bold text-muted-foreground">
        {count === 1 ? "star" : "stars"}
      </span>
    </div>
  )
}
