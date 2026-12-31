import { Section } from "@/components/Section";

export function GetIn() {
  return (
    <Section id="get-in" label="How people get in">
      <p className="mt-10 max-w-3xl text-pretty font-display text-2xl font-medium leading-snug tracking-tight text-ink sm:text-4xl">
        FORGE is small on purpose. You get in by what you&rsquo;ve built, not by
        signing up, and applications are closed for now.
      </p>
      <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted sm:mt-8">
        Until they open: build something, finish it, and put it where people can
        see it. That&rsquo;s the first thing we&rsquo;ll ask for.
      </p>
    </Section>
  );
}
