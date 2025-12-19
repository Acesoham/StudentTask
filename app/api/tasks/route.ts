import { type NextRequest, NextResponse } from "next/server"
import { taskStore } from "@/lib/task-store"

export async function GET() {
  const tasks = taskStore.getAllTasks()
  return NextResponse.json(tasks)
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    const task = taskStore.createTask(data)
    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create task" }, { status: 400 })
  }
}
