import { createFileRoute } from "@tanstack/react-router";
import { Bot, Send, AlertTriangle, User } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHeader, Section, SiteLayout } from "@/components/site/SiteLayout";
import { assistantSuggestions, assistantReplies } from "@/data/mock";

export const Route = createFileRoute("/assistant")({
  head: () => ({
    meta: [
      { title: "AI Health Assistant — RuralCare" },
      {
        name: "description",
        content:
          "Ask everyday health questions and get simple, general guidance from the RuralCare demo health assistant.",
      },
      { property: "og:title", content: "AI Health Assistant — RuralCare" },
      { property: "og:description", content: "Simple health answers in plain language." },
    ],
  }),
  component: Assistant,
});

type Message = { id: number; role: "assistant" | "user"; text: string };

const welcome: Message = {
  id: 0,
  role: "assistant",
  text: "Namaskara! I am the RuralCare health assistant. Ask me about symptoms, nutrition, pregnancy care or government health schemes, and I will explain in simple words.",
};

const fallback =
  "I can share general guidance on common symptoms, nutrition, maternal and child care, diabetes and government health schemes. For anything severe or persistent, please consult a doctor through the Telemedicine page or visit your nearest health centre.";

function Assistant() {
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [input, setInput] = useState("");
  const idRef = useRef(1);

  function ask(question: string) {
    const text = question.trim();
    if (!text) return;
    const userMsg: Message = { id: idRef.current++, role: "user", text };
    const reply: Message = {
      id: idRef.current++,
      role: "assistant",
      text: assistantReplies[text] ?? fallback,
    };
    setMessages((m) => [...m, userMsg, reply]);
    setInput("");
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    ask(input);
  }

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="AI Health Assistant"
        title="Ask a health question"
        description="Demo assistant with scripted answers — no external service is called."
      />

      <Section className="max-w-3xl">
        <div className="card-surface flex flex-col p-5 sm:p-6">
          <div className="space-y-4" role="log" aria-live="polite">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex items-start gap-3 ${m.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${
                    m.role === "user" ? "bg-primary" : "bg-medical-soft"
                  }`}
                >
                  {m.role === "user" ? (
                    <User className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
                  ) : (
                    <Bot className="h-4 w-4 text-medical" aria-hidden="true" />
                  )}
                </span>
                <p
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {m.text}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
              Suggested questions
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {assistantSuggestions.map((s) => (
                <Button key={s} variant="outline" size="sm" onClick={() => ask(s)}>
                  {s}
                </Button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your health question..."
              aria-label="Your question"
              className="h-12"
            />
            <Button type="submit" size="icon" className="h-12 w-12 shrink-0" aria-label="Send">
              <Send className="h-5 w-5" aria-hidden="true" />
            </Button>
          </form>
        </div>

        <p className="mt-5 flex items-start gap-2 rounded-xl border border-border bg-muted p-4 text-sm text-muted-foreground">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-warning" aria-hidden="true" />
          This assistant provides general health guidance only and is not a substitute for
          professional medical advice.
        </p>
      </Section>
    </SiteLayout>
  );
}
