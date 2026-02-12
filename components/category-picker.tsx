"use client"

import { cn } from "@/lib/utils"
import { BookOpen, Brush, Dumbbell, Home, Music, Sparkles } from "lucide-react"

export type TaskCategory = "homework" | "chores" | "fun" | "creative" | "exercise" | "music"

interface CategoryOption {
  value: TaskCategory
  label: string
  icon: React.ReactNode
  bgColor: string
  activeColor: string
}

const categories: CategoryOption[] = [
  {
    value: "homework",
    label: "Homework",
    icon: <BookOpen className="size-5" />,
    bgColor: "bg-[var(--color-fun-blue)]/15",
    activeColor: "bg-[var(--color-fun-blue)] text-card",
  },
  {
    value: "chores",
    label: "Chores",
    icon: <Home className="size-5" />,
    bgColor: "bg-[var(--color-fun-green)]/15",
    activeColor: "bg-[var(--color-fun-green)] text-card",
  },
  {
    value: "fun",
    label: "Fun",
    icon: <Sparkles className="size-5" />,
    bgColor: "bg-[var(--color-fun-yellow)]/15",
    activeColor: "bg-[var(--color-fun-yellow)] text-foreground",
  },
  {
    value: "creative",
    label: "Creative",
    icon: <Brush className="size-5" />,
    bgColor: "bg-[var(--color-fun-pink)]/15",
    activeColor: "bg-[var(--color-fun-pink)] text-card",
  },
  {
    value: "exercise",
    label: "Exercise",
    icon: <Dumbbell className="size-5" />,
    bgColor: "bg-[var(--color-fun-orange)]/15",
    activeColor: "bg-[var(--color-fun-orange)] text-card",
  },
  {
    value: "music",
    label: "Music",
    icon: <Music className="size-5" />,
    bgColor: "bg-primary/15",
    activeColor: "bg-primary text-primary-foreground",
  },
]

export function CategoryPicker({
  selected,
  onSelect,
}: {
  selected: TaskCategory
  onSelect: (category: TaskCategory) => void
}) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {categories.map((cat) => (
        <button
          key={cat.value}
          type="button"
          onClick={() => onSelect(cat.value)}
          className={cn(
            "flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-all",
            selected === cat.value ? cat.activeColor : cat.bgColor + " text-foreground hover:scale-105",
          )}
        >
          {cat.icon}
          <span>{cat.label}</span>
        </button>
      ))}
    </div>
  )
}

export function getCategoryConfig(category: TaskCategory) {
  return categories.find((c) => c.value === category) ?? categories[0]
}
