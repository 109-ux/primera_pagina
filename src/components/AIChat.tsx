import { useState, useRef, useEffect } from "react";
import { useServerFn } from "@tanstack/react-start";
import { MessageSquare, X, Send, Scale, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { sendChatMessage } from "@/lib/chat.functions";

type Msg = { role: "user" | "assistant"; content: string };

const INITIAL: Msg = {
  role: "assistant",
  content:
    "Soy el asistente legal de **Espaza & Monteón Abogados**. Puedo orientarte en materia **laboral, fiscal o penal** bajo el marco jurídico mexicano. ¿Cuál es tu situación?",
};

export function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([INITIAL]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const send = useServerFn(sendChatMessage);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    try {
      const res = await send({ data: { messages: next.map(m => ({ role: m.role, content: m.content })) } });
      setMessages([...next, { role: "assistant", content: res.text }]);
    } catch {
      setMessages([...next, { role: "assistant", content: "Ocurrió un error. Por favor contáctanos por WhatsApp para atención inmediata." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* FAB */}
      <button
        onClick={() => setOpen(v => !v)}
        aria-label={open ? "Cerrar asistente legal" : "Abrir asistente legal IA"}
        aria-expanded={open}
        aria-controls="ai-chat-panel"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-gradient-gold px-5 py-4 text-black font-semibold shadow-gold animate-pulse-gold hover:scale-105 transition-transform"
      >
        {open ? <X className="size-5" aria-hidden="true" /> : <MessageSquare className="size-5" aria-hidden="true" />}
        {!open && <span className="hidden sm:inline text-sm">Consulta IA gratis</span>}
      </button>

      {open && (
        <div
          id="ai-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="ai-chat-title"
          className="fixed bottom-24 right-2 left-2 sm:left-auto sm:right-6 z-50 sm:w-[420px] h-[min(600px,calc(100dvh-8rem))] flex flex-col glass-panel rounded-2xl overflow-hidden shadow-hard animate-fade-up"
        >
          <header className="flex items-center gap-3 px-5 py-4 border-b border-border bg-gradient-to-b from-card to-transparent">
            <div className="flex size-10 items-center justify-center rounded-full bg-gradient-gold">
              <Scale className="size-5 text-black" aria-hidden="true" />
            </div>
            <div>
              <div id="ai-chat-title" className="font-display text-base leading-none">Asistente Legal IA</div>
              <div className="text-xs text-muted-foreground mt-1">Espaza & Monteón · En línea</div>
            </div>
          </header>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 space-y-4" aria-live="polite" aria-atomic="false">
            {messages.map((m, i) => (
              <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                <div className={
                  m.role === "user"
                    ? "max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-gold text-black px-4 py-2.5 text-sm"
                    : "max-w-[90%] rounded-2xl rounded-bl-sm bg-secondary text-foreground px-4 py-3 text-sm prose prose-sm prose-invert max-w-none [&_p]:my-1 [&_strong]:text-gold"
                }>
                  {m.role === "assistant" ? <ReactMarkdown>{m.content}</ReactMarkdown> : m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-secondary px-4 py-3 text-sm text-muted-foreground flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin text-gold" /> Analizando…
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="border-t border-border p-3 flex gap-2 bg-card/50">
            <input
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Escribe tu consulta…"
              disabled={loading}
              aria-label="Mensaje para el asistente legal"
              className="flex-1 bg-input rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex items-center justify-center size-10 rounded-full bg-gradient-gold text-black disabled:opacity-40 hover:scale-105 transition-transform"
              aria-label="Enviar mensaje"
            >
              <Send className="size-4" aria-hidden="true" />
            </button>
          </form>
          <div className="px-4 pb-3 text-[10px] text-muted-foreground text-center">
            Orientación general. Para asesoría formal, agenda consulta.
          </div>
        </div>
      )}
    </>
  );
}