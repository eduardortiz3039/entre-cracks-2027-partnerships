
import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const clean = (v: unknown, max = 2000) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey || !recipient) {
    return NextResponse.json(
      { error: "not_configured" },
      { status: 503 }
    );
  }

  let raw: Record<string, unknown>;

  try {
    const parsed = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid JSON");
    }
    raw = parsed;
  } catch {
    return NextResponse.json(
      { error: "bad_json" },
      { status: 400 }
    );
  }

  // Protección básica contra bots
  if (clean(raw.website)) {
    return NextResponse.json({ ok: true });
  }

  const data = {
    nombre: clean(raw.nombre, 150),
    empresa: clean(raw.empresa, 200),
    cargo: clean(raw.cargo, 150),
    correo: clean(raw.correo, 200),
    modalidad: clean(raw.modalidad, 200),
    mensaje: clean(raw.mensaje, 3000),
    consentimiento:
      raw.consentimiento === "on" ||
      raw.consentimiento === true,
  };

  if (
    !data.nombre ||
    !data.empresa ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo) ||
    !data.modalidad
  ) {
    return NextResponse.json(
      {
        error: "invalid",
        message: "Completa nombre, empresa, correo válido y modalidad.",
      },
      { status: 400 }
    );
  }

  if (!data.consentimiento) {
    return NextResponse.json(
      {
        error: "consent",
        message: "Debes aceptar el consentimiento de privacidad.",
      },
      { status: 400 }
    );
  }

  try {
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: `Entre Cracks <${sender}>`,
      to: [recipient],
      replyTo: data.correo,
      subject: "Nueva solicitud de alianza | Entre Cracks 2027",
      text: `
NUEVA SOLICITUD DE ALIANZA
ENTRE CRACKS 2027

Nombre: ${data.nombre}
Empresa: ${data.empresa}
Cargo: ${data.cargo || "No especificado"}
Correo: ${data.correo}
Modalidad: ${data.modalidad}

Mensaje:
${data.mensaje || "Sin mensaje adicional"}

Consentimiento de privacidad: Aceptado
Fecha: ${new Date().toISOString()}

Solicitud recibida desde la página web de Entre Cracks.
      `.trim(),
    });

    if (error) {
      console.error("Resend error:", error.name);

      return NextResponse.json(
        {
          error: "upstream",
          message: "No se pudo entregar tu mensaje. Inténtalo más tarde.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      {
        error: "upstream",
        message: "No se pudo entregar tu mensaje. Inténtalo más tarde.",
      },
      { status: 502 }
    );
  }
}
