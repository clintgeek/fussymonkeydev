import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch — email, GitHub, or LinkedIn. No forms, no funnels.",
};

export default function ContactPage() {
  return (
    <section className="pt-32 pb-16 px-8 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary mb-4 font-bold tracking-tight">
          Contact
        </h1>
        <p className="text-xs font-mono text-text-tertiary mb-20">
          available for interesting problems
        </p>

        <div className="max-w-xl space-y-10">
          {/* Email */}
          <div>
            <h2 className="text-xs font-mono text-text-tertiary mb-3">
              email
            </h2>
            <a
              href="mailto:hello@fussymonkey.dev"
              className="text-lg sm:text-xl font-medium text-accent hover:text-accent-hover transition-colors duration-200"
            >
              hello@fussymonkey.dev
            </a>
          </div>

          {/* GitHub */}
          <div>
            <h2 className="text-xs font-mono text-text-tertiary mb-3">
              github
            </h2>
            <a
              href="https://github.com/clintgeek"
              className="text-lg sm:text-xl text-text-secondary hover:text-text-primary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              github.com/clintgeek
            </a>
          </div>

          {/* LinkedIn */}
          <div>
            <h2 className="text-xs font-mono text-text-tertiary mb-3">
              linkedin
            </h2>
            <a
              href="https://linkedin.com/in/TODO"
              className="text-lg sm:text-xl text-text-secondary hover:text-text-primary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              {/* TODO: Chef — replace with actual LinkedIn */}
              linkedin.com/in/TODO
            </a>
          </div>
        </div>

        <div className="mt-20 pt-12 border-t border-border-subtle max-w-xl">
          <p className="text-base text-text-secondary leading-relaxed">
            Prefer email for initial contact. No forms, no scheduling widgets,
            no sales funnels. Just a straightforward conversation about
            whether the problem is interesting and the fit makes sense.
          </p>
        </div>
      </div>
    </section>
  );
}
