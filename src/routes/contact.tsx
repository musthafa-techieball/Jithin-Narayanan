import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ds/PageHeader";
import { Card } from "@/components/ds/Card";
import { Input } from "@/components/ds/Input";
import { Textarea } from "@/components/ds/Textarea";
import { Label } from "@/components/ds/Label";
import { Button } from "@/components/ds/Button";
import { Separator } from "@/components/ds/Separator";
import { ArrowRight, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { z } from "zod";

const Schema = z.object({
  name: z.string().trim().min(1, "Required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  subject: z.string().trim().min(1, "Required").max(200),
  message: z.string().trim().min(1, "Required").max(2000),
});

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Jithin Narayanan" },
      {
        name: "description",
        content: "Open to discussing roles, consulting, and engineering collaborations.",
      },
      { property: "og:title", content: "Contact — Jithin Narayanan" },
      {
        property: "og:description",
        content: "Open to discussing roles, consulting, and engineering collaborations.",
      },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = Schema.safeParse(form);
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const i of parsed.error.issues) e[i.path[0] as string] = i.message;
      setErrors(e);
      return;
    }
    setErrors({});
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!res.ok) throw new Error("send failed");
      setStatus("sent");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <AppShell>
      <PageHeader
        title="Contact"
        subtitle="Open to discussing roles, consulting engagements, and engineering collaborations — reach out here."
      />

      <div className="grid gap-8 lg:grid-cols-[1fr_280px] items-start animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Form */}
        <Card variant="outlined" padding="p-8">
          <form onSubmit={submit} className="space-y-5">
            <div className="grid grid-cols-[80px_1fr] items-center gap-4">
              <Label htmlFor="name" className="!mb-0">
                name:
              </Label>
              <Input
                id="name"
                mono
                placeholder='"Enter your name"'
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                error={errors.name}
              />
            </div>
            <div className="grid grid-cols-[80px_1fr] items-center gap-4">
              <Label htmlFor="email" className="!mb-0">
                email:
              </Label>
              <Input
                id="email"
                mono
                placeholder='"your@email.com"'
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                error={errors.email}
              />
            </div>
            <div className="grid grid-cols-[80px_1fr] items-center gap-4">
              <Label htmlFor="subject" className="!mb-0">
                sub:
              </Label>
              <Input
                id="subject"
                mono
                placeholder='"Email subject..."'
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                error={errors.subject}
              />
            </div>

            <Textarea
              mono
              rows={8}
              placeholder='"Write your message here..."'
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              error={errors.message}
            />
            <Separator />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs text-muted-foreground">
                {status === "sending" && "Transmitting..."}
                {status === "sent" && (
                  <span className="text-[color:var(--brand-secondary)]">
                    ✓ Message sent successfully.
                  </span>
                )}
                {status === "error" && (
                  <span className="text-destructive">Transmission failed.</span>
                )}
                {status === "idle" && "Ready for transmission..."}
              </span>
              <Button
                variant="primary"
                rightIcon={ArrowRight}
                loading={status === "sending"}
                type="submit"
              >
                {"> send_message --force_"}
              </Button>
            </div>
          </form>
        </Card>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Direct email */}
          <div className="rounded-lg border border-border bg-card p-5">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-3">
              // direct_line
            </p>
            <a
              href="mailto:jithin.narayanan026@gmail.com"
              className="group flex items-start gap-3 hover:text-[color:var(--brand-secondary)] transition-colors"
            >
              <Mail
                size={15}
                className="shrink-0 text-muted-foreground group-hover:text-[color:var(--brand-secondary)]"
              />
              <span className="font-mono text-xs break-all text-foreground group-hover:text-[color:var(--brand-secondary)]">
                jithin.narayanan026@gmail.com
              </span>
            </a>
            <p className="mt-3 font-mono text-[11px] text-muted-foreground">
              avg. response <span className="text-foreground">~24h</span>
            </p>
          </div>

          {/* Quick info */}
          <div className="rounded-lg border border-border bg-card p-5 space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground mb-1">
              // quick_info
            </p>
            <div className="flex items-start gap-3 text-foreground/80">
              <MapPin size={15} className="shrink-0 text-muted-foreground mt-0.5" />
              <span className="font-mono text-xs">Muvattupuzha, Kochi, Kerala</span>
            </div>
            <div className="flex items-start gap-3 text-foreground/80">
              <Clock size={15} className="shrink-0 text-muted-foreground mt-0.5" />
              <span className="font-mono text-xs">8+ years · Technical Lead</span>
            </div>
          </div>

          {/* Status */}
          <div className="rounded-lg border border-border bg-card px-5 py-4 font-mono text-xs">
            <div className="flex items-center gap-2 text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--brand-secondary)] status-pulse" />
              <span>open to discuss business</span>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
