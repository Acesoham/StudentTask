"use client"

import type { Task } from "@/lib/types"
import { Calendar, Pencil, Trash2 } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}

export function TaskCard({ task, onToggle, onEdit, onDelete }: TaskCardProps) {
  const priorityColors = {
    low: "bg-green-100 text-green-700 border-green-200",
    medium: "bg-orange-100 text-orange-700 border-orange-200",
    high: "bg-red-100 text-red-700 border-red-200",
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })
  }

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <Checkbox checked={task.status === "completed"} onCheckedChange={() => onToggle(task.id)} className="mt-1" />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3
              className={`text-lg font-semibold text-gray-900 ${task.status === "completed" ? "line-through opacity-60" : ""}`}
            >
              {task.title}
            </h3>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onEdit(task)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                aria-label="Edit task"
              >
                <Pencil className="w-4 h-4 text-gray-500" />
              </button>
              <button
                onClick={() => onDelete(task.id)}
                className="p-1.5 hover:bg-red-50 rounded-lg transition-colors"
                aria-label="Delete task"
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap mb-3">
            <Badge variant="outline" className={`${priorityColors[task.priority]} capitalize`}>
              {task.priority}
            </Badge>
            {task.status === "completed" && (
              <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">
                ✓ Completed
              </Badge>
            )}
          </div>

          <p className="text-gray-600 text-sm mb-3">{task.description}</p>

          <div className="flex items-center gap-2 text-gray-500">
            <Calendar className="w-4 h-4" />
            <span className="text-sm">{formatDate(task.dueDate)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
