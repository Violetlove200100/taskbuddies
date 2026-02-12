"use client"

import { ListTodo } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border bg-card px-6 py-12 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-primary/10">
        <ListTodo className="size-8 text-primary" />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-extrabold text-foreground">No tasks yet!</h3>
        <p className="text-base font-semibold text-muted-foreground">
          Add your first task above and start earning stars
        </p>
      </div>
    </div>
  )
}
