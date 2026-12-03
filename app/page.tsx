import Image from "next/image";
import { socialLinks, KIT_PATH } from "./lib/config";
import { Card } from "app/components/ui/card";
import { Eyebrow } from "app/components/ui/eyebrow";
import { Button } from "app/components/ui/button";

const link = "underline decoration-2 underline-offset-2 hover:bg-amber";

export default function Page() {
  return (
    <section className="mx-auto max-w-[680px] px-4 py-10">
      <a href={socialLinks.twitter} target="_blank">
        <Image
          src="/profile.png"
          alt="Profile photo"
          className="rounded-full border-2 border-ink bg-card block mx-auto mb-8 sm:float-right sm:ml-6 sm:mb-4 grayscale hover:grayscale-0"
          width={160}
          height={160}
          priority
        />
      </a>
      <h1 className="font-display text-[32px] font-bold leading-tight mb-6">
        Hey it&apos;s Antra👋
      </h1>
      <div className="font-body text-[15px] leading-[1.45] text-ink space-y-4">
        <p>
          I help businesses streamline their operations and scale faster using
          AI Automation @{" "}
          <a href="https://acceliyo.com/" target="_blank" className={link}>
            Acceliyo
          </a>
          .
        </p>
        <p>
          I love creating an impact through my work and making a real
          difference in people&apos;s lives.
        </p>
        <p>
          In my free time, I enjoy sketching, writing, and traveling. Human
          behavior fascinates me, and I&apos;m always up for a good
          conversation.
        </p>
      </div>

      <Card className="clear-both mt-10">
        <Eyebrow>Free download</Eyebrow>
        <p className="font-display text-lg font-semibold mt-1">
          An AI OS that remembers your work.
        </p>
        <p className="font-body text-[15px] leading-[1.45] mt-1 mb-4">
          A productivity system that gives your AI agent memory and caps your
          day at three priorities.
        </p>
        <Button as="a" href={KIT_PATH}>
          Get the AI OS kit
        </Button>
      </Card>
    </section>
  );
}
