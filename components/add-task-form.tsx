"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { CategoryPicker, type TaskCategory } from "@/components/category-picker"

interface AddTaskFormProps {
  onAdd: (text: string, category: TaskCategory) => void
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [text, setText] = useState("")
  const [category, setCategory] = useState<TaskCategory>("homework")
  const [isExpanded, setIsExpanded] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text.trim(), category)
    setText("")
    setIsExpanded(false)
  }

  return (
    <div className="rounded-2xl border-2 border-dashed border-primary/30 bg-card p-4 transition-all">
      {!isExpanded ? (
        <button
          type="button"
          onClick={() => setIsExpanded(true)}
          className="flex w-full items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
        >
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
            <Plus className="size-5 text-primary" />
          </div>
          <span className="text-lg font-bold">Add a new task...</span>
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Input
            autoFocus
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What do you need to do?"
            className="h-12 rounded-xl border-2 border-primary/20 bg-secondary text-lg font-semibold placeholder:text-muted-foreground focus-visible:border-primary"
          />
          <CategoryPicker selected={category} onSelect={setCategory} />
          <div className="flex gap-2">
            <Button
              type="submit"
              disabled={!text.trim()}
              className="h-11 flex-1 rounded-xl bg-primary text-lg font-bold text-primary-foreground shadow-md hover:bg-primary/90 disabled:opacity-40"
            >
              <Plus className="mr-1 size-5" />
              Add Task
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsExpanded(false)
                setText("")
              }}
              className="h-11 rounded-xl border-2 text-lg font-bold"
            >
              Cancel
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}
