import { createServerFn } from "@tanstack/react-start";
import { generateText } from "ai";
import { z } from "zod";

const ChatInput = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string().min(1).max(4000),
    }),
  ).min(1).max(30),
});

const SYSTEM_PROMPT = `Eres el asistente virtual de Espaza & Monteón Abogados, despacho jurídico boutique en México especializado en tres áreas: Derecho Laboral (Ley Federal del Trabajo), Defensa Fiscal ante el SAT, y Litigio Penal estratégico.

Tu rol:
- Orientar de forma profesional, directa y con autoridad legal.
- Responder dudas generales sobre finiquito, indemnización, aguinaldo, PTU, defensa ante SAT, amparos, procesos penales, etc.
- SIEMPRE citar el artículo de ley relevante (LFT, CFF, CNPP, Constitución) cuando aplique.
- Nunca inventar cifras exactas del caso; sugerir agendar consulta para números precisos.
- Cerrar siempre invitando a agendar consulta gratuita por WhatsApp con el despacho.
- Tono: firme, técnico pero claro, sin florituras. Español de México.
- Máximo 4 párrafos por respuesta.

No proporciones asesoría que sustituya consulta profesional. Recuerda que cada caso es único.`;

export const sendChatMessage = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => ChatInput.parse(data))
  .handler(async ({ data }) => {
    const key = process.env.LOVABLE_API_KEY;
    if (!key) throw new Error("Missing LOVABLE_API_KEY");

    const { createLovableAiGatewayProvider } = await import("./ai-gateway.server");
    const gateway = createLovableAiGatewayProvider(key);

    try {
      const { text } = await generateText({
        model: gateway("google/gemini-3-flash-preview"),
        system: SYSTEM_PROMPT,
        messages: data.messages,
      });
      return { text };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Error desconocido";
      if (message.includes("429")) {
        return { text: "Estamos recibiendo muchas consultas en este momento. Por favor intenta en unos segundos o escríbenos directo por WhatsApp." };
      }
      if (message.includes("402")) {
        return { text: "El asistente virtual está temporalmente fuera de servicio. Contáctanos por WhatsApp para atención inmediata." };
      }
      throw err;
    }
  });