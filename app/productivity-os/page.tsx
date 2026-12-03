import type { Metadata } from "next";
import { KIT_PATH } from "../lib/config";
import { kitVersions } from "../lib/kit-versions";
import { Card } from "app/components/ui/card";
import { Eyebrow } from "app/components/ui/eyebrow";
import { Chip } from "app/components/ui/chip";
import { EmailForm } from "app/components/email-form";

export const metadata: Metadata = {
  title: "AI OS Starter Kit",
  description:
    "A free productivity system for your AI agent: three priorities a day, memory that survives the session, and a weekly review. Plain markdown files on your machine.",
  alternates: { canonical: KIT_PATH },
  openGraph: {
    title: "AI OS Starter Kit",
    description:
      "Three priorities a day. Zero morning re-onboarding. Free, plain markdown, yours to keep.",
    url: KIT_PATH,
    images: [
      "/og?title=AI+OS+Starter+Kit&subtitle=Three+priorities+a+day.+Zero+morning+re-onboarding.",
    ],
  },
};

const tree = `CLAUDE.md           # Project instructions Claude reads every session
GOALS.md            # Current sprint, short, medium, and long-term goals

context/            # Who you are and what you do
  about-me.md       # You, what you sell, who you serve, current focus
  voice.md          # How anything written in your name should read

memory/             # The system's memory
  patterns.md       # Distilled rules, promoted from feedback
  feedback.md       # Every correction you give the agent
  tasks.md          # Open work across sessions
  sessions.md       # One entry per session, newest first

projects/           # One folder per active project or client
outputs/            # Every finished deliverable, by type
data/               # Lead lists, exports, reference material
workflows/          # Multi-step recurring processes
assets/             # Logos, templates, brand material
archive/            # Finished or stale files (gitignored)

apps/
  dashboard/        # Visual dashboard (published as a Claude Artifact by /start)

sops/               # Process design docs you write for yourself
  README.md         # Why SOPs are not skills

.claude/skills/     # What the agent actually executes
  setup-my-os/      # Interview you once and fill in the files above
  start/            # Plan your day and open the dashboard
  wrap/             # Capture the session at the end
  learn/            # Promote repeated corrections into patterns
  review/           # Weekly review of goals vs. real activity`;

const problems = [
  "Every morning starts with twenty minutes of re-onboarding your agent.",
  "Your to-do list never ends, so the important work waits.",
  "Decisions get re-litigated next week because the session that made them is gone.",
  "Prompts do not compound. Memory does.",
];

const steps: { name: string; body: string }[] = [
  {
    name: "Orient",
    body: "/start loads your context, asks for today's priorities, and opens your dashboard.",
  },
  {
    name: "Work",
    body: "You do the actual work. Claude follows your rules and voice guide. Check off tasks in the dashboard as you go.",
  },
  {
    name: "Capture",
    body: "Corrections go to memory/feedback.md. /wrap writes the session summary.",
  },
  {
    name: "Distill",
    body: "/learn promotes repeated corrections into memory/patterns.md.",
  },
  {
    name: "Review",
    body: "/review compares your goals to what you actually did this week.",
  },
];

const h2 = "font-display text-2xl font-bold leading-tight mt-1 mb-4";
const body = "font-body text-[15px] leading-[1.45] text-ink";

export default function Page() {
  const versions = [...kitVersions].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="mx-auto max-w-[760px] px-4 py-10 space-y-16">
      <section>
        <Chip>Free, for Claude Code</Chip>
        <h1 className="font-display text-[34px] sm:text-[44px] font-bold leading-[1.1] mt-4 mb-4">
          Three priorities a day. Zero morning re-onboarding.
        </h1>
        <p className={`${body} text-[17px] max-w-[560px] mb-6`}>
          A productivity system for your AI agent. It caps your day at three
          priorities, gives back the twenty minutes you spend re-onboarding
          your agent every morning, and writes decisions down so they survive
          the session.
        </p>
        <EmailForm className="max-w-[560px]" />
      </section>

      <section>
        <Eyebrow>The problem</Eyebrow>
        <h2 className={h2}>You use an agent daily. It forgets daily.</h2>
        <ul className="space-y-3">
          {problems.map((line, i) => {
            const last = i === problems.length - 1;
            return (
              <li
                key={line}
                className={
                  last
                    ? "font-display text-xl font-bold bg-amber border-2 border-ink rounded-card shadow-hard p-4"
                    : `${body} border-l-4 border-ink pl-4`
                }
              >
                {line}
              </li>
            );
          })}
        </ul>
        <p className={`${body} mt-6`}>
          /start caps your day at three priorities. Decisions are written down
          and survive the session. You can write a better prompt every
          morning, or you can build a system that gives that time back. This
          kit is the second one.
        </p>
      </section>

      <section>
        <Eyebrow>What you get</Eyebrow>
        <h2 className={h2}>A folder of plain markdown files.</h2>
        <Card className="p-5 sm:p-8">
          <pre className="overflow-x-auto font-mono text-[13px] sm:text-sm leading-[1.7] text-ink">
            <code>{tree}</code>
          </pre>
        </Card>
        <p className={`${body} mt-6`}>
          The six work folders (projects/, outputs/, data/, workflows/,
          assets/, archive/) ship with a README explaining what belongs there,
          and most carry one sample file named EXAMPLE- so you can see the
          shape. Delete the samples whenever you like.
        </p>
      </section>

      <section>
        <Eyebrow>How the loop works</Eyebrow>
        <h2 className={h2}>Five steps. Each pass makes the next one faster.</h2>
        <ol className="space-y-3">
          {steps.map((s, i) => (
            <li key={s.name}>
              <Card className="flex gap-4 items-start">
                <span className="font-display text-xl font-bold bg-blue text-ink border-2 border-ink rounded-full w-9 h-9 shrink-0 flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <p className="font-display text-lg font-semibold">{s.name}</p>
                  <p className={body}>{s.body}</p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
        <p className={`${body} mt-6`}>
          Each pass makes the next session faster, and the week ends with
          proof of what moved. That is the whole idea.
        </p>
      </section>

      <section>
        <Eyebrow>Your data, your machine</Eyebrow>
        <h2 className={h2}>Nothing leaves your computer.</h2>
        <p className={`${body} max-w-[620px]`}>
          All context is plain markdown files on your computer. Nothing is
          sent to a third-party platform or stored on someone else&apos;s
          server. You can back up to Git if you want a cloud copy, but the
          data never leaves your control.
        </p>
      </section>

      <section>
        <Eyebrow>Version history</Eyebrow>
        <h2 className={h2}>What shipped, newest first.</h2>
        <div className="space-y-4">
          {versions.map((v) => (
            <Card key={v.version}>
              <div className="flex items-baseline gap-3 mb-2">
                <p className="font-display text-xl font-bold">{v.version}</p>
                <time dateTime={v.date} className="font-body text-[13px] text-muted">
                  {v.date}
                </time>
              </div>
              <ul className="list-disc pl-5 space-y-1">
                {v.changes.map((c) => (
                  <li key={c} className={body}>
                    {c}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <Eyebrow>Get the kit</Eyebrow>
        <h2 className={h2}>Unzip it, run /setup-my-os, start your day.</h2>
        <EmailForm className="max-w-[560px]" />
      </section>
    </div>
  );
}
