import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/layout/AppShell";
import { PageHeader } from "@/components/ds/PageHeader";
import { Reveal } from "@/components/ds/Reveal";
import { JourneyTimeline } from "@/components/cards/JourneyTimeline";
import { journeyPhases } from "@/lib/content";

export const Route = createFileRoute("/journey")({
  head: () => ({
    meta: [
      { title: "Background — Jithin Narayanan" },
      {
        name: "description",
        content: "From a first commit in 2018 to leading frontend architecture today.",
      },
      { property: "og:title", content: "Background — Jithin Narayanan" },
      {
        property: "og:description",
        content: "From a first commit in 2018 to leading frontend architecture today.",
      },
    ],
  }),
  component: JourneyPage,
});

function JourneyPage() {
  return (
    <AppShell>
      <PageHeader
        title="Background.md"
        subtitle="8+ years of shipping front-end systems — from a first React.js commit to leading architecture for enterprise telecom platforms."
      />

      {/* Opening */}
      <Reveal className="mb-12 max-w-2xl">
        <p className="text-lg text-foreground/90 leading-relaxed">
          Every role on this path added a layer — a new stack, a harder scale problem, a bigger
          team to support. The constant has been React.js, and more recently, treating AI-assisted
          development as a core engineering skill rather than a shortcut.
        </p>
      </Reveal>

      {/* Chapter 1 */}
      <Reveal as="section" className="mb-12 max-w-2xl">
        <p className="font-mono text-xs text-muted-foreground mb-3">// chapter_01 · 2018–2021</p>
        <h2 className="text-xl font-bold mb-4">Techversant Infotech — where it started.</h2>
        <p className="text-foreground/85 leading-relaxed">
          Fresh out of a Computer Engineering degree, my first real build was a Music Distribution
          System — automating content delivery across 15+ Digital Service Providers via
          single-click deployment. React.js on the front end, AWS Lambda for large media uploads,
          ColdFusion and SQL on the back end.
        </p>
        <p className="mt-3 text-foreground/85 leading-relaxed">
          It taught me that good front-end work doesn't stop at the UI — it has to hold up against
          whatever the back end throws at it.
        </p>
      </Reveal>

      {/* Chapter 2 */}
      <Reveal as="section" className="mb-12 max-w-2xl">
        <p className="font-mono text-xs text-muted-foreground mb-3">// chapter_02 · 2021–2023</p>
        <h2 className="text-xl font-bold mb-4">QBurst — scale changes everything.</h2>
        <p className="text-foreground/85 leading-relaxed">
          Moved to front-end development for a large-scale Japanese e-commerce platform — product
          catalog, search, and checkout at real traffic. Pushed CI/CD further with Jenkins and
          Selenium, catching regressions automatically at the pull request stage.
        </p>
        <p className="mt-3 text-foreground/85 leading-relaxed">
          This is also where I started experimenting with AI-assisted coding workflows for
          component generation, test authoring, and documentation — early, foundational vibe coding
          practice.
        </p>
      </Reveal>

      {/* Chapter 3 */}
      <Reveal as="section" className="mb-12 max-w-2xl">
        <p className="font-mono text-xs text-muted-foreground mb-3">// chapter_03 · 2024</p>
        <h2 className="text-xl font-bold mb-4">Kyndryl & Mercedes-Benz — enterprise scale.</h2>
        <p className="text-foreground/85 leading-relaxed">
          As Senior Software Engineer on the Mercedes-Benz R&amp;D India account, I helped build
          MB Alice — an enterprise IAM platform managing users, roles, and organizations for a
          global user base. Redux state management optimization and memoization cut response time
          by 40%; tighter architectural review cut post-deployment bugs by 80%.
        </p>
      </Reveal>

      {/* Chapter 4 */}
      <Reveal as="section" className="mb-16 max-w-2xl">
        <p className="font-mono text-xs text-muted-foreground mb-3">// chapter_04 · present</p>
        <h2 className="text-xl font-bold mb-4">Infinite Solutions — leading architecture.</h2>
        <p className="text-foreground/85 leading-relaxed">
          Now a Technical Lead, owning micro-frontend architecture for Telecom domain applications.
          Claude Code and agentic workflows are part of the daily toolkit — not a novelty, but a
          production habit that compounds: faster delivery, with full engineering judgment over
          every change before it ships.
        </p>
        <blockquote className="mt-6 border-l-2 border-[color:var(--brand-secondary)] pl-4 font-mono text-sm text-muted-foreground italic">
          "The tools change. The responsibility for what ships doesn't."
        </blockquote>
      </Reveal>

      {/* Timeline */}
      <Reveal className="mt-4">
        <JourneyTimeline phases={journeyPhases} />
      </Reveal>
    </AppShell>
  );
}
