import { type NextRequest, NextResponse } from "next/server"
import { taskStore } from "@/lib/task-store"

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const task = taskStore.toggleTaskStatus(id)

  if (!task) {
    return NextResponse.json({ error: "Task not found" }, { status: 404 })
  }

  return NextResponse.json(task)
}
