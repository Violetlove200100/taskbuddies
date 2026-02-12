"use client"

import { useState } from "react"
import { Check, Star, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { getCategoryConfig, type TaskCategory } from "@/components/category-picker"

export interface Task {
  id: string
  text: string
  completed: boolean
  category: TaskCategory
  stars: number
}

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)
  const config = getCategoryConfig(task.category)

  function handleToggle() {
    if (!task.completed) {
      setIsAnimating(true)
      setTimeout(() => setIsAnimating(false), 600)
    }
    onToggle(task.id)
  }

  return (
    <div
      className={cn(
        "group relative flex items-center gap-4 rounded-2xl border-2 bg-card p-4 transition-all",
        task.completed
          ? "border-primary/20 opacity-70"
          : "border-border shadow-sm hover:shadow-md hover:border-primary/30",
        isAnimating && "animate-bounce"
      )}
    >
      <button
        onClick={handleToggle}
        aria-label={task.completed ? "Mark task as incomplete" : "Mark task as complete"}
        className={cn(
          "flex size-11 shrink-0 items-center justify-center rounded-xl border-2 transition-all",
          task.completed
            ? "border-primary bg-primary text-primary-foreground"
            : "border-primary/30 bg-primary/5 hover:border-primary hover:bg-primary/10"
        )}
      >
        {task.completed && <Check className="size-6" strokeWidth={3} />}
      </button>

      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <span
          className={cn(
            "text-lg font-bold leading-tight transition-all",
            task.completed && "text-muted-foreground line-through"
          )}
        >
          {task.text}
        </span>
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-xs font-bold",
              task.completed ? "bg-muted text-muted-foreground" : config.bgColor + " text-foreground"
            )}
          >
            {config.icon}
            {config.label}
          </span>
          <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[var(--color-fun-orange)]">
            <Star className="size-3.5 fill-[var(--color-fun-orange)]" />
            +{task.stars}
          </span>
        </div>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground opacity-0 transition-all hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100"
      >
        <Trash2 className="size-4" />
      </button>
    </div>
  )
}
