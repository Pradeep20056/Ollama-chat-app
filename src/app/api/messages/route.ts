import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  const client = await clientPromise;
  const db = client.db("ai_ollama_db");
  const messages = await db.collection("messages").find({}).toArray();
  return NextResponse.json(messages);
}

export async function POST(req: Request) {
  const { role, content } = await req.json();
  const client = await clientPromise;
  const db = client.db("ai_ollama_db");

  await db.collection("messages").insertOne({ role, content, createdAt: new Date() });
  return NextResponse.json({ success: true });
}
