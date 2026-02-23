"use client";

import { BlurFade } from "@/components/ui/blur-fade";

const details = [
  { label: "Currently", value: "Senior Engineer, Vercel" },
  { label: "Previously", value: "Linear, Stripe" },
  { label: "Focus", value: "Design systems, Interaction design" },
  { label: "Based in", value: "San Francisco, CA" },
];

export function About() {
  return (
    <section className="relative w-full py-32 px-6">
      <div className="mx-auto max-w-[640px]">
        <BlurFade delay={0} inView>
          <p className="text-[clamp(1.125rem,2.5vw,1.375rem)] font-normal leading-[1.6] tracking-[-0.01em] text-[var(--gray-11)]">
            I&apos;m Alex. For the past eight years I&apos;ve been obsessing
            over the details that make interfaces feel alive &mdash; the
            timing of a transition, the weight of a typeface, the rhythm of
            a layout.
          </p>
        </BlurFade>

        <BlurFade delay={0.1} inView>
          <p className="mt-8 text-[15px] leading-[1.7] text-[var(--gray-8)]">
            My work sits at the intersection of design and engineering. I
            believe the best digital products are those where technology
            disappears and what remains is a feeling &mdash; of clarity, of
            care, of something made with intention.
          </p>
        </BlurFade>

        <BlurFade delay={0.2} inView>
          <div className="mt-10 flex flex-col gap-3 border-t border-[var(--gray-3)] pt-6">
            {details.map((d) => (
              <div
                key={d.label}
                className="flex items-center justify-between"
              >
                <span className="text-[13px] text-[var(--gray-7)]">
                  {d.label}
                </span>
                <span className="text-[13px] text-[var(--gray-10)]">
                  {d.value}
                </span>
              </div>
            ))}
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
