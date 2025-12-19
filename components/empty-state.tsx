"use client"

import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  onAddTask: () => void
}

export function EmptyState({ onAddTask }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="mb-6">
        <img src="/friendly-clipboard-with-checklist-illustration.jpg" alt="No tasks" className="w-48 h-48" />
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">No tasks yet</h3>
      <p className="text-gray-500 mb-6">Add your first task to get started!</p>
      <Button onClick={onAddTask}>
        <Plus className="w-4 h-4 mr-2" />
        Add Task
      </Button>
    </div>
  )
}
