import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { Heading } from "@/components/ds/Heading";
import { Card } from "@/components/ds/Card";
import { Section } from "@/components/ds/Section";
import { Badge } from "@/components/ds/Badge";
import { Reveal } from "@/components/ds/Reveal";
import { CommitLog } from "@/components/cards/CommitLog";
import { deployments, achievements, awards, techStack, education, softSkills } from "@/lib/content";
import { MapPin, Sparkles, Award, Briefcase, GraduationCap, Download } from "lucide-react";
import { Icon } from "@/components/ds/Icon";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jithin Narayanan — Technical Lead & Front-End Specialist" },
      {
        name: "description",
        content:
          "Senior Front-End Engineer & Technical Lead with 8+ years architecting scalable React.js applications across Telecom, E-Commerce and Enterprise domains, and 2+ years of hands-on production experience with Claude Code and agentic AI workflows.",
      },
      {
        property: "og:title",
        content: "Jithin Narayanan — Technical Lead & Front-End Specialist",
      },
      {
        property: "og:description",
        content:
          "Senior Front-End Engineer architecting scalable React.js applications, with 2+ years of hands-on experience in AI-assisted and agentic development.",
      },
    ],
  }),
  component: HomePage,
});

const techStackLabels: Record<keyof typeof techStack, string> = {
  frontend: "frontend",
  aiAssistedDev: "ai_assisted_dev",
  devopsBuild: "devops_build",
  testing: "testing",
  cloudBackend: "cloud_backend",
  tools: "tools",
};

function HomePage() {
  return (
    <AppShell>
      {/* Hero + Status */}
      <section className="grid gap-8 md:grid-cols-[1fr_320px] items-start animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div>
          <Heading level={1} size="2xl">
            <span className="text-muted-foreground font-mono mr-2">#</span>
            Jithin Narayanan
          </Heading>
          <p className="mt-2 font-mono text-sm text-muted-foreground">
            Technical Lead • Front-End Specialist • AI-Assisted Development
          </p>
          <p className="mt-5 max-w-xl text-base text-foreground/85 leading-relaxed">
            Senior Front-End Engineer with 8+ years architecting scalable, high-performance web
            applications across Telecom, E-Commerce, and Enterprise domains. Among the early
            adopters of AI-assisted and agentic development, with 2+ years of hands-on production
            experience using Claude Code — while retaining full engineering judgment over every
            line that ships.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-5 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Icon icon={MapPin} size="xs" /> Kochi, Kerala, India
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon icon={Briefcase} size="xs" /> 8+ years experience
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Icon icon={Sparkles} size="xs" /> React.js + Claude Code
            </span>
          </div>
          <a
            href="/jithin-narayanan-techlead.pdf"
            download
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[color:var(--brand-secondary)] px-4 py-2 font-mono text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            <Download size={14} /> Download Resume
          </a>
        </div>
        <Card variant="terminal" title="STATUS" className="w-full">
          <div className="space-y-1">
            <div>
              <span className="text-muted-foreground">role:</span>{" "}
              <span className="text-[color:var(--brand-secondary)]">technical_lead</span>
            </div>
            <div>
              <span className="text-muted-foreground">company:</span>{" "}
              <span className="text-[color:var(--brand-secondary)]">infinite_solutions</span>
            </div>
            <div>
              <span className="text-muted-foreground">focus:</span>{" "}
              <span className="text-[color:var(--terminal-fg)]">react_ecosystem + ai_workflows</span>
            </div>
            <div className="pt-2 inline-flex items-center gap-2 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-[color:var(--brand-secondary)] status-pulse" />
              open to opportunities
            </div>
          </div>
        </Card>
      </section>

      {/* Key Achievements */}
      <div className="mt-12 grid gap-4 grid-cols-2 md:grid-cols-4">
        {achievements.map((a, i) => (
          <Reveal key={a.label} delay={i * 80}>
            <div className="rounded-lg border border-border bg-card p-5 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md hover:border-[color:var(--brand-secondary)]">
              <p className="font-mono text-3xl font-bold text-[color:var(--brand-secondary)]">
                {a.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{a.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Deployment History */}
      <Reveal className="mt-16">
        <Section title="EXPERIENCE_LOG">
          <CommitLog items={deployments} />
        </Section>
      </Reveal>

      {/* Awards */}
      <div className="mt-16">
        <p className="font-mono text-xs text-muted-foreground mb-3">AWARDS_AND_RECOGNITION.JSON</p>
        <div className="grid gap-4 md:grid-cols-2">
          {awards.map((a, i) => (
            <Reveal key={a.title} delay={i * 100}>
              <div className="group flex items-start gap-3 rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:border-[color:var(--brand-secondary)] hover:-translate-y-1 hover:shadow-md">
                <Icon
                  icon={Award}
                  size="md"
                  className="mt-0.5 shrink-0 text-[color:var(--brand-secondary)] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                />
                <div>
                  <p className="font-mono text-sm font-semibold text-foreground">{a.title}</p>
                  <p className="mt-1 text-sm text-foreground/80">{a.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Education + Soft Skills */}
      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {/* Education */}
        <div>
          <p className="font-mono text-xs text-muted-foreground mb-3">EDUCATION.JSON</p>
          <div className="space-y-3">
            {education.map((e, i) => (
              <Reveal key={e.degree} delay={i * 100}>
                <div className="group flex items-start gap-3 rounded-lg border border-border bg-card p-5 transition-all duration-300 hover:border-[color:var(--brand-secondary)] hover:-translate-y-1 hover:shadow-md">
                  <Icon
                    icon={GraduationCap}
                    size="md"
                    className="mt-0.5 shrink-0 text-[color:var(--brand-secondary)] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                  />
                  <div>
                    <p className="font-mono text-sm font-semibold text-foreground">{e.degree}</p>
                    <p className="mt-1 text-sm text-foreground/80">{e.school}</p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {e.year} · {e.detail}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <Reveal delay={100}>
          <p className="font-mono text-xs text-muted-foreground mb-3">SOFT_SKILLS.JSON</p>
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="flex flex-wrap gap-2">
              {softSkills.map((s, i) => (
                <span
                  key={s}
                  className="animate-in fade-in zoom-in-95 duration-500"
                  style={{ animationDelay: `${i * 60}ms`, animationFillMode: "backwards" }}
                >
                  <Badge
                    color="green"
                    label={s}
                    className="transition-transform duration-200 hover:scale-105 hover:shadow-sm"
                  />
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Tech Stack */}
      <Reveal className="mt-16">
        <p className="font-mono text-xs text-muted-foreground mb-3">TECH_STACK.YML</p>
        <Card variant="outlined" padding="p-6">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
            {Object.entries(techStack).map(([k, items], i) => (
              <div
                key={k}
                className="animate-in fade-in slide-in-from-bottom-2 duration-500"
                style={{ animationDelay: `${i * 70}ms`, animationFillMode: "backwards" }}
              >
                <p className="font-mono text-xs font-semibold text-foreground mb-2">
                  📁 {techStackLabels[k as keyof typeof techStack]}:
                </p>
                <ul className="space-y-1 font-mono text-sm text-foreground/80">
                  {items.map((it) => (
                    <li key={it} className="transition-colors hover:text-foreground">
                      - {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>
    </AppShell>
  );
}
