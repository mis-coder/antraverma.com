import type { Metadata } from "next";
import { KIT_PATH } from "../lib/config";
import { Card } from "app/components/ui/card";
import { Eyebrow } from "app/components/ui/eyebrow";
import { EmailForm } from "app/components/email-form";

export const metadata: Metadata = {
  title: "AI OS Starter Kit",
  description:
    "Why I stopped renting my AI's memory and built my own local-first operating system. The system I run my business on, packaged and free.",
  alternates: { canonical: KIT_PATH },
  openGraph: {
    title: "AI OS Starter Kit",
    description:
      "I stopped renting my AI's memory and built my own. The system, packaged and free.",
    url: KIT_PATH,
    images: [
      "/og?title=AI+OS+Starter+Kit&subtitle=I+stopped+renting+my+AI%27s+memory.",
    ],
  },
};

const features: { name: string; body: string }[] = [
  {
    name: "Remembers everything",
    body: "Your context lives in plain files it reads every session. Nothing resets when a platform switches models.",
  },
  {
    name: "Three priorities a day",
    body: "A hard cap on the day, so the work that matters gets done instead of buried under a list that never ends.",
  },
  {
    name: "A loop that compounds",
    body: "Each day it orients you, you work, it captures what changed and what you decided. The week ends with proof of what moved.",
  },
  {
    name: "Local-first",
    body: "Plain markdown on your own computer. Nothing leaves your machine. Back up to Git if you want a cloud copy.",
  },
];

const problems = [
  "A hosted chat forgets everything at midnight. Every session starts from zero.",
  "Re-onboarding your agent eats the first twenty minutes of the day.",
  "Decisions get re-litigated next week, because the session that made them is gone.",
];

const h2 = "font-display text-2xl font-bold leading-tight mt-1 mb-4";
const body = "font-body text-[15px] leading-[1.45] text-ink";

export default function Page() {
  return (
    <div className="mx-auto max-w-[680px] px-4 py-10 space-y-16">
      <section>
        <h1 className="font-display text-[34px] sm:text-[44px] font-bold leading-[1.1] mb-4">
          I stopped renting my AI&apos;s memory.
        </h1>
        <p className={`${body} text-[17px] max-w-[560px]`}>
          Every morning I re-explained my whole business to a blank prompt box.
          Client context, my writing voice, months of instructions, gone the
          moment a platform switched models. So I built a system that remembers
          instead. This is it, packaged, and it&apos;s free.
        </p>
      </section>

      <section>
        <Eyebrow>The problem</Eyebrow>
        <h2 className={h2}>You&apos;re renting your AI&apos;s memory.</h2>
        <ul className="space-y-3">
          {problems.map((line) => (
            <li key={line} className={`${body} border-l-4 border-ink pl-4`}>
              {line}
            </li>
          ))}
          <li className="font-display text-xl font-bold bg-amber border-2 border-ink rounded-card shadow-hard p-4">
            Prompts don&apos;t compound. Memory does.
          </li>
        </ul>
      </section>

      <section>
        <Eyebrow>Why I built it</Eyebrow>
        <h2 className={h2}>
          After a year freelancing, I was drowning in manual loops.
        </h2>
        <p className={`${body} max-w-[620px]`}>
          I was treating client delivery like an unscalable nine to five,
          re-explaining the same context every single day. So I stopped renting
          memory and built my own operating system: a folder of plain files on
          my machine that preserves context indefinitely, plans my day before I
          open the laptop, and keeps every decision I make. I have run my
          business on it for months. The kit is that exact system, with my
          details swapped for placeholders you fill in once.
        </p>
      </section>

      <section>
        <Eyebrow>What it does</Eyebrow>
        <h2 className={h2}>What the system actually does.</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {features.map((f) => (
            <Card key={f.name}>
              <p className="font-display text-lg font-semibold mb-1">{f.name}</p>
              <p className={body}>{f.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <Eyebrow>Get the kit</Eyebrow>
        <h2 className={h2}>Take the system for yourself.</h2>
        <p className={`${body} max-w-[560px] mb-6`}>
          Unzip it, run the setup once to fill in your own details, and start
          your next session with everything already in place. Free, one email,
          no spam.
        </p>
        <EmailForm className="max-w-[560px]" />
      </section>
    </div>
  );
}
