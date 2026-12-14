import { NextResponse } from "next/server";
import { addFaq, getFaqs } from "@/lib/db";

export async function GET() {
  try {
    const faqs = getFaqs();
    return NextResponse.json({ faqs });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al leer preguntas frecuentes";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const pregunta = typeof body.pregunta === "string" ? body.pregunta.trim() : "";
    const respuesta = typeof body.respuesta === "string" ? body.respuesta.trim() : "";
    const categoria = typeof body.categoria === "string" && body.categoria.trim() ? body.categoria.trim() : "General";

    if (!pregunta || !respuesta) {
      return NextResponse.json(
        { error: "La pregunta y la respuesta son obligatorias." },
        { status: 400 }
      );
    }

    const faq = addFaq(pregunta, respuesta, categoria);
    return NextResponse.json({ faq }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Error al guardar la pregunta";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
