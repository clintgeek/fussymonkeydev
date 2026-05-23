import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description:
    "Independent engineering practice with deep experience in platform modernization, operational systems, and distributed architecture.",
};

export default function AboutPage() {
  return (
    <section className="pt-32 pb-16 px-8 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary mb-4 font-bold tracking-tight">
          About
        </h1>
        <p className="text-xs font-mono text-text-tertiary mb-20">
          the short version
        </p>

        <div className="max-w-3xl space-y-8 text-base sm:text-lg text-text-secondary leading-relaxed">
          {/* TODO: Chef — replace with your actual background */}
          <p>
            FussyMonkey.dev is an independent engineering practice with roots in
            platform engineering, operational systems, and distributed
            architecture. The work here comes from years of building and
            operating production systems under real constraints — not
            theoretical ones.
          </p>

          <p>
            The focus is practical: modernizing platforms that have outgrown their
            original design, building operational tooling that reduces friction,
            and improving the engineering workflows that teams depend on every
            day.
          </p>

          <p>
            Before going independent, the background includes engineering
            leadership across multiple organizations — building teams, running
            production systems, and navigating the kind of technical debt that
            accumulates when software actually gets used.
          </p>

          <p>
            The philosophy is straightforward: operationally reliable beats
            theoretically elegant. Systems that continue working long after the
            original heroics wear off are more valuable than systems that
            required heroics in the first place.
          </p>

          <p className="text-text-tertiary">
            Edge cases are just normal operations.
          </p>
        </div>

        {/* Technical interests */}
        <div className="mt-20 pt-12 border-t border-border-subtle max-w-3xl">
          <h2 className="text-xs font-mono text-text-tertiary mb-6">
            technical interests
          </h2>
          <div className="flex flex-wrap gap-x-8 gap-y-3">
            {[
              "platform modernization",
              "distributed systems",
              "release engineering",
              "observability",
              "developer tooling",
              "AI-assisted workflows",
              "operational reliability",
              "infrastructure simplification",
            ].map((interest) => (
              <span
                key={interest}
                className="text-base text-text-secondary"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
