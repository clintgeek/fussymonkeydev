# FussyMonkey.dev

> Handcrafted code. Mildly obsessive.

This is the repository for the independent engineering practice website of FussyMonkey.dev, focused on platform modernization, operational tooling, and distributed systems.

---

## 🛠️ Technology Stack & Architecture

* **Framework**: Next.js 16 (App Router) using TypeScript.
* **Styling**: Tailwind CSS v4 utilizing native CSS variables for design token overrides.
* **Fonts**: Fully optimized self-hosted Google Fonts (`Inter`, `Playfair Display`, and `JetBrains Mono` for technical labels).
* **Notes Engine**: Server-rendered Markdown/MDX system using `next-mdx-remote` and `rehype-pretty-code` / `shiki` for compile-time syntax highlighting.
* **Deployment**: Standalone Docker container designed to run behind a reverse proxy (Nginx).

---

## 💻 Local Development

### Prerequisites
* Node.js (v22 or newer)
* Docker & Docker Compose (for local containerized testing)

### Commands

**Start the development server:**
```bash
npm run dev
```

**Generate a production build:**
```bash
npm run build
```

**Run linting validation:**
```bash
npm run lint
```

**Deploy locally in Docker:**
```bash
docker compose up -d --build
```

---

## ⚖️ License

Copyright © 2026 Clint Crocker / FussyMonkey.dev

The source for this site is publicly visible for educational and reference purposes.

Please do not reuse the branding, written content, design identity, or represent derivative works as affiliated with FussyMonkey.
