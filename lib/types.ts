export type Priority = "low" | "medium" | "high"
export type TaskStatus = "pending" | "completed"

export interface Task {
  id: string
  title: string
  description: string
  priority: Priority
  dueDate: string
  status: TaskStatus
  createdAt: string
}

export interface TaskFormData {
  title: string
  description: string
  priority: Priority
  dueDate: string
}
