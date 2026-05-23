import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";

/* ─── Custom HTML Evidence Artifacts ─── */
const releaseAutomationArtifact = (
  <pre className="p-0 border-0 bg-transparent text-[10px] leading-relaxed text-text-secondary overflow-x-auto select-none">
    <code>
      {`# .github/workflows/release.yml
name: Release Pipeline
on:
  push:
    tags: ['v*.*.*']
jobs:
  release:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run Security Scanner
        run: trivy image --severity HIGH,CRITICAL $IMAGE_NAME
      - name: Deploy Canary (10% traffic)
        run: helm upgrade --install --set image.tag=\${{ github.ref_name }} canary-gateway ./charts/gateway
      - name: Verify Health Metrics
        run: ./scripts/verify-health.sh --timeout=300s`}
    </code>
  </pre>
);

const stranglerRoutingArtifact = (
  <pre className="p-0 border-0 bg-transparent text-[10px] leading-relaxed text-text-secondary overflow-x-auto select-none">
    <code>
      {`// gateway/middleware/strangler.go
package middleware

import (
	"net/http"
	"strings"
)

// RouteTraffic directs traffic based on migration status
func RouteTraffic(legacy, modernized http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Modernized billing system cutover is 100% complete
		if strings.HasPrefix(r.URL.Path, "/api/v1/billing/") {
			modernized.ServeHTTP(w, r)
			return
		}
		// Default fallback routing to legacy monolith
		legacy.ServeHTTP(w, r)
	})
}`}
    </code>
  </pre>
);

export default function HomePage() {
  return (
    <>
      {/* ─── Hero ─── */}
      <section className="pt-32 pb-12 px-8 sm:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Context & Identity */}
            <div className="lg:col-span-7">
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary mb-6 leading-tight font-bold tracking-tight">
                FussyMonkey<span className="text-accent">.dev</span>
              </h1>

              <p className="text-lg sm:text-xl text-text-secondary max-w-2xl mb-6 leading-relaxed font-normal">
                Independent engineering practice focused on platform modernization,
                operational tooling, and distributed systems.
              </p>

              <p className="text-xs font-mono text-accent mb-8">
                Handcrafted code. Mildly obsessive.
              </p>

              <div className="flex flex-wrap gap-x-8 gap-y-3 mb-8">
                <Link
                  href="/work"
                  className="text-xs font-mono text-accent hover:text-accent-hover transition-colors duration-200"
                >
                  View Work
                </Link>
                <Link
                  href="/notes"
                  className="text-xs font-mono text-text-secondary hover:text-text-primary transition-colors duration-200"
                >
                  Engineering Notes
                </Link>
                <Link
                  href="https://github.com/clintgeek"
                  className="text-xs font-mono text-text-secondary hover:text-text-primary transition-colors duration-200"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </Link>
                <Link
                  href="/contact"
                  className="text-xs font-mono text-text-secondary hover:text-text-primary transition-colors duration-200"
                >
                  Contact
                </Link>
              </div>

              {/* Practice Status Notice — imperfect, authentic human detail */}
              <div className="p-3 border border-dashed border-accent/20 bg-accent/5 rounded text-xs font-mono text-text-secondary max-w-xl">
                <span className="text-accent font-semibold">⚡ Practice Status:</span> Fully booked for greenfield development. Available exclusively for emergency infrastructure untangling, platform migrations, and release bottleneck mitigation.
              </div>
            </div>

            {/* Right Column: Operational Anchor */}
            <div className="lg:col-span-5 w-full">
              <div className="font-mono text-[11px] leading-relaxed text-text-secondary select-none overflow-x-auto border-l border-accent/20 pl-6 py-2">
                <pre className="p-0 border-0 bg-transparent text-[10px] leading-relaxed text-text-secondary">
                  <code className="text-text-secondary">
                    {`# nginx.conf (strangler-gateway configuration)
upstream legacy_monolith {
    server 10.120.0.2:8080 max_fails=3;
}

upstream billing_v2 {
    server 10.120.0.4:8080 max_fails=3;
}

server {
    listen 80;
    server_name fussymonkey.dev;

    # Route billing traffic to v2
    location /api/v1/billing/ {
        proxy_pass http://billing_v2;
        include proxy_params;
    }

    # Default fallback to legacy
    location / {
        proxy_pass http://legacy_monolith;
        include proxy_params;
    }
}`}
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Selected Work (Moved Higher) ─── */}
      <section className="py-12 px-8 sm:px-12">
        <div className="mx-auto max-w-6xl border-t border-border-subtle/30 pt-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-text-primary mb-3 font-semibold tracking-tight">
            Selected Work
          </h2>
          <p className="text-xs font-mono text-text-tertiary mb-10">
            Engineering problems solved
          </p>

          <div className="space-y-12">
            <ProjectCard
              title="Release Automation System"
              summary="Automated a multi-stage manual release workflow that had become a recurring operational bottleneck. Reduced deployment friction, improved repeatability, and removed several high-risk manual steps."
              tags={["CI/CD", "automation", "operational tooling"]}
              artifact={releaseAutomationArtifact}
            />
            <ProjectCard
              title="Platform Migration"
              summary="Incremental migration of a legacy monolith to a maintainable service architecture. Focused on operational stability during transition — zero-downtime cutover with rollback capability at every stage."
              tags={["modernization", "distributed systems", "reliability"]}
              artifact={stranglerRoutingArtifact}
            />
          </div>

          <div className="mt-12">
            <Link
              href="/work"
              className="text-sm font-mono text-accent hover:text-accent-hover transition-colors duration-200"
            >
              View all work →
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Focus Areas (Engineering Practice — Asymmetrical) ─── */}
      <section className="py-12 px-8 sm:px-12">
        <div className="mx-auto max-w-6xl border-t border-border-subtle/30 pt-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-text-primary mb-3 font-semibold tracking-tight">
            Engineering Practice
          </h2>
          <p className="text-xs font-mono text-text-tertiary mb-12">
            How I operate and when we should talk
          </p>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            {/* Left: Usually called when... (Heavyweight, bold layout) */}
            <div className="md:col-span-7 space-y-10">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-text-primary mb-6 font-semibold tracking-tight">
                  Usually called when:
                </h3>
                <ul className="space-y-6 text-base text-text-secondary leading-relaxed">
                  <li className="flex items-start gap-4">
                    <span className="text-accent font-mono mt-1 text-xs">01</span>
                    <span>
                      <strong>Deployments require ceremony and luck.</strong> If releases are after-hours operations where engineers wait on call &quot;just in case,&quot; the automation is failing you. I build repeatable release pipelines that run during the day with zero drama.
                    </span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-accent font-mono mt-1 text-xs">02</span>
                    <span>
                      <strong>Nobody wants to touch the billing system.</strong> Or any other core module that has drifted into institutional folklore. I incrementally extract fragilities and modernize them via strangler migrations with dual-write safety.
                    </span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-accent font-mono mt-1 text-xs">03</span>
                    <span>
                      <strong>Tribal knowledge has replaced documentation.</strong> When onboarding takes weeks and staging setups are precious snowflakes, developers stop shipping. I build self-service developer platforms and standardized CLI tools.
                    </span>
                  </li>
                  <li className="flex items-start gap-4">
                    <span className="text-accent font-mono mt-1 text-xs">04</span>
                    <span>
                      <strong>Incidents are resolved via SSH and guess-work.</strong> If you lack structured tracing across boundaries, finding a latency spike is needle-in-a-haystack work. I instrument systems with clean OpenTelemetry context propagation.
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right: Technical Stance & Philosophy */}
            <div className="md:col-span-5 space-y-6 pt-2 md:pt-4 border-t md:border-t-0 md:border-l border-border-subtle/30 md:pl-10">
              <span className="text-[10px] font-mono text-text-tertiary block mb-2">Technical Stance</span>

              <div className="py-1">
                <h4 className="font-mono text-sm text-text-primary mb-1 font-semibold">
                  {"// Pragmatism > Dogma"}
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  I don&apos;t advocate for complete rewrites or trendy architectures. I value stable, boring infrastructure that continues to run long after the original deployment heroics wear off.
                </p>
              </div>

              <div className="py-1">
                <h4 className="font-mono text-sm text-text-primary mb-1 font-semibold">
                  {"// Tooling as Leverage"}
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Automation is only useful if it matches the team&apos;s cognitive model. Clumsy automation is worse than manual execution; tooling must feel like a natural extension of your workflow.
                </p>
              </div>

              <div className="py-1">
                <h4 className="font-mono text-sm text-text-primary mb-1 font-semibold">
                  {"// Lived-in Systems"}
                </h4>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Every production system is slightly messy. The goal isn&apos;t academic purity; the goal is creating interfaces, boundaries, and tests that make the mess safe to modify and operate.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
