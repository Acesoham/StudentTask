import type { Task, TaskFormData } from "./types"

// In-memory store (replace with MongoDB later)
const tasks: Task[] = [
]
export const taskStore = {
  getAllTasks: (): Task[] => {
    return tasks
  },

  getTaskById: (id: string): Task | undefined => {
    return tasks.find((task) => task.id === id)
  },

  createTask: (data: TaskFormData): Task => {
    const newTask: Task = {
      id: Date.now().toString(),
      ...data,
      status: "pending",
      createdAt: new Date().toISOString(),
    }
    tasks.push(newTask)
    return newTask
  },

  updateTask: (id: string, data: Partial<Task>): Task | null => {
    const index = tasks.findIndex((task) => task.id === id)
    if (index === -1) return null

    tasks[index] = { ...tasks[index], ...data }
    return tasks[index]
  },

  deleteTask: (id: string): boolean => {
    const index = tasks.findIndex((task) => task.id === id)
    if (index === -1) return false

    tasks.splice(index, 1)
    return true
  },

  toggleTaskStatus: (id: string): Task | null => {
    const task = tasks.find((task) => task.id === id)
    if (!task) return null

    task.status = task.status === "pending" ? "completed" : "pending"
    return task
  },
}
