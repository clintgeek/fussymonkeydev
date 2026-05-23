import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle mt-auto">
      <div className="mx-auto max-w-6xl px-8 sm:px-12 py-10">
        {/* Tech stack */}
        <div className="mb-5">
          <p className="text-xs font-mono text-text-tertiary tracking-wide mb-1">
            Built with
          </p>
          <p className="text-xs font-mono text-text-secondary">
            TypeScript · Next.js · Tailwind · Docker · CI/CD
          </p>
        </div>

        {/* Human detail — the fingerprints */}
        <div className="mb-5">
          <p className="text-xs font-mono text-text-tertiary tracking-wide mb-1">
            Daily drivers
          </p>
          <p className="text-xs font-mono text-text-secondary">
            Arch Linux · Neovim · ThinkPad T14 · MX Master 3S (right click is failing but I&apos;m too stubborn to replace it) · Roasted coffee
          </p>
        </div>

        <div className="mb-6">
          <p className="text-xs font-mono text-text-tertiary">
            Built quietly in Arkansas.
          </p>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-8 border-t border-border-subtle">
          <p className="text-xs text-text-tertiary">
            © {currentYear} FussyMonkey.dev
          </p>

          <div className="flex gap-6">
            <a
              href="https://github.com/clintgeek"
              className="text-xs text-text-tertiary hover:text-text-secondary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/TODO"
              className="text-xs text-text-tertiary hover:text-text-secondary transition-colors duration-200"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <Link
              href="/contact"
              className="text-xs text-text-tertiary hover:text-text-secondary transition-colors duration-200"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
