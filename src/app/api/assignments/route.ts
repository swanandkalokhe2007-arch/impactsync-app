import { NextResponse } from "next/server";
import { Task, Assignment } from "@/models/mock";

export async function POST(request: Request) {
  try {
    const { taskId, volunteerId } = await request.json();

    // Check if task is already filled
    const task = await Task.findById(taskId);
    if (!task)
      return NextResponse.json({ error: "Task not found" }, { status: 404 });

    if (task.assignedVolunteers.length >= task.volunteersNeeded) {
      return NextResponse.json(
        { error: "Task is already filled" },
        { status: 400 },
      );
    }

    // Check if volunteer is already assigned to this task
    const existing = await Assignment.findOne({ taskId, volunteerId });
    if (existing)
      return NextResponse.json({ error: "Already assigned" }, { status: 400 });

    const assignment = await Assignment.create({ taskId, volunteerId });

    // Update task
    await Task.findByIdAndUpdate(taskId, {
      assignedVolunteers: [...task.assignedVolunteers, volunteerId],
      status:
        task.assignedVolunteers.length + 1 >= task.volunteersNeeded
          ? "Filled"
          : "Open",
    });

    return NextResponse.json(assignment);
  } catch (error) {
    return NextResponse.json({ error: "Assignment failed" }, { status: 500 });
  }
}
