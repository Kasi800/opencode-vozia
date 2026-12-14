import { NextResponse } from "next/server";
import { getCalls } from "@/lib/db";

export async function GET() {
  try {
    const calls = getCalls();
    return NextResponse.json({ calls });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al leer llamadas";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
