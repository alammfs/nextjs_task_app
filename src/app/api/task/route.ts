
import { NextResponse } from "next/server";

let tasks = [
  { id: 1, name: "First Task" },
  { id: 2, name: "Second Task" }
];

export async function GET() {
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const body = await req.json();
  const newTask = { id: Date.now(), name: body.name };
  tasks.push(newTask);
  return NextResponse.json(newTask);
}
