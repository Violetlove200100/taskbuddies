"use client"

import { useState, useCallback, useMemo } from "react"
import { Sparkles, Trophy } from "lucide-react"
import { StarCounter } from "@/components/star-counter"
import { TaskCard, type Task } from "@/components/task-card"
import { AddTaskForm } from "@/components/add-task-form"
import { Confetti } from "@/components/confetti"
import { ProgressRing } from "@/components/progress-ring"
import { EmptyState } from "@/components/empty-state"
import type { TaskCategory } from "@/components/category-picker"

const INITIAL_TASKS: Task[] = [
  { id: "1", text: "Read a book for 20 minutes", completed: false, category: "homework", stars: 3 },
  { id: "2", text: "Clean up my room", completed: false, category: "chores", stars: 2 },
  { id: "3", text: "Draw a picture of my pet", completed: true, category: "creative", stars: 2 },
  { id: "4", text: "Practice jumping jacks", completed: false, category: "exercise", stars: 1 },
  { id: "5", text: "Help set the dinner table", completed: false, category: "chores", stars: 2 },
]

function getStarsForCategory(category: TaskCategory): number {
  const starMap: Record<TaskCategory, number> = {
    homework: 3,
    chores: 2,
    fun: 1,
    creative: 2,
    exercise: 1,
    music: 2,
  }
  return starMap[category]
}

export default function TodoApp() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS)
  const [showConfetti, setShowConfetti] = useState(false)
  const [confettiKey, setConfettiKey] = useState(0)

  const completedCount = useMemo(() => tasks.filter((t) => t.completed).length, [tasks])
  const totalStars = useMemo(() => tasks.filter((t) => t.completed).reduce((acc, t) => acc + t.stars, 0), [tasks])
  const allDone = tasks.length > 0 && completedCount === tasks.length

  const handleToggle = useCallback((id: string) => {
    setTasks((prev) => {
      const task = prev.find((t) => t.id === id)
      if (task && !task.completed) {
        setConfettiKey((k) => k + 1)
        setShowConfetti(true)
        setTimeout(() => setShowConfetti(false), 100)
      }
      return prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    })
  }, [])

  const handleDelete = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const handleAdd = useCallback((text: string, category: TaskCategory) => {
    const newTask: Task = {
      id: Date.now().toString(),
      text,
      completed: false,
      category,
      stars: getStarsForCategory(category),
    }
    setTasks((prev) => [newTask, ...prev])
  }, [])

  const pendingTasks = tasks.filter((t) => !t.completed)
  const doneTasks = tasks.filter((t) => t.completed)

  return (
    <main className="min-h-screen bg-background">
      <Confetti key={confettiKey} active={showConfetti} />

      {/* Header */}
      <header className="sticky top-0 z-40 border-b-2 border-border bg-card/80 backdrop-blur-lg">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Sparkles className="size-5" />
            </div>
            <h1 className="text-xl font-extrabold tracking-tight text-foreground md:text-2xl">
              TaskBuddies
            </h1>
          </div>
          <StarCounter count={totalStars} />
        </div>
      </header>

      <div className="mx-auto max-w-2xl px-4 py-6">
        {/* Stats */}
        <section className="mb-6 flex items-center gap-6 rounded-2xl border-2 border-border bg-card p-5">
          <ProgressRing completed={completedCount} total={tasks.length} />
          <div className="flex flex-1 flex-col gap-2">
            <h2 className="text-lg font-extrabold text-foreground">
              {allDone
                ? "All tasks complete!"
                : completedCount === 0
                  ? "Let's get started!"
                  : `${completedCount} of ${tasks.length} done`}
            </h2>
            <p className="text-sm font-semibold text-muted-foreground">
              {allDone
                ? "Amazing job! You earned all your stars today!"
                : `Complete tasks to earn stars. You have ${tasks.length - completedCount} ${tasks.length - completedCount === 1 ? "task" : "tasks"} left.`}
            </p>
            {allDone && (
              <div className="mt-1 flex items-center gap-2 rounded-xl bg-[var(--color-fun-yellow)] px-3 py-2 text-foreground">
                <Trophy className="size-5 text-[var(--color-fun-orange)]" />
                <span className="text-sm font-extrabold">Super Star Champion!</span>
              </div>
            )}
          </div>
        </section>

        {/* Add Task */}
        <section className="mb-6">
          <AddTaskForm onAdd={handleAdd} />
        </section>

        {/* Task Lists */}
        {tasks.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="flex flex-col gap-6">
            {/* Pending */}
            {pendingTasks.length > 0 && (
              <section>
                <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                  To Do ({pendingTasks.length})
                </h3>
                <div className="flex flex-col gap-3">
                  {pendingTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={handleToggle}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Done */}
            {doneTasks.length > 0 && (
              <section>
                <h3 className="mb-3 text-sm font-extrabold uppercase tracking-wider text-muted-foreground">
                  Completed ({doneTasks.length})
                </h3>
                <div className="flex flex-col gap-3">
                  {doneTasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onToggle={handleToggle}
                      onDelete={handleDelete}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
