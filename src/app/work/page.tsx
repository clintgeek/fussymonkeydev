import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected engineering work — platform modernization, operational tooling, distributed systems, and workflow automation.",
};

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

const observabilityArtifact = (
  <pre className="p-0 border-0 bg-transparent text-[10px] leading-relaxed text-text-secondary overflow-x-auto select-none">
    <code>
{`// internal/telemetry/middleware.go
package telemetry

import (
	"context"
	"net/http"

	"go.opentelemetry.io/otel"
	"go.opentelemetry.io/otel/propagation"
	"go.opentelemetry.io/otel/trace"
)

// TracePropagation injects incoming trace context into server request spans
func TracePropagation(next http.Handler) http.Handler {
	tracer := otel.Tracer("gateway-router")
	propagator := otel.GetTextMapPropagator()

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		ctx := propagator.Extract(r.Context(), propagation.HeaderCarrier(r.Header))
		ctx, span := tracer.Start(ctx, r.Method+" "+r.URL.Path,
			trace.WithSpanKind(trace.SpanKindServer),
		)
		defer span.End()

		next.ServeHTTP(w, r.WithContext(ctx))
	})
}`}
    </code>
  </pre>
);

const devPlatformArtifact = (
  <pre className="p-0 border-0 bg-transparent text-[10px] leading-relaxed text-text-secondary overflow-x-auto select-none">
    <code>
{`# terraform/modules/sandbox/main.tf
# Provision isolated developer sandboxes on demand
resource "cloudflare_record" "sandbox" {
  zone_id = var.cloudflare_zone_id
  name    = "sandbox-\${var.env_name}"
  value   = var.gateway_ip
  type    = "A"
  ttl     = 120
}

resource "postgresql_database" "sandbox_db" {
  name  = "db_\${var.env_name}"
  owner = "sandbox_user"
}

resource "kubernetes_namespace" "sandbox" {
  metadata {
    name = "sandbox-\${var.env_name}"
    labels = {
      lifecycle = "ephemeral"
      owner     = var.developer_id
    }
  }
}`}
    </code>
  </pre>
);

/* ─── Projects Data ─── */
const projects = [
  {
    title: "Release Automation System",
    summary:
      "Automated a multi-stage manual release workflow that had become a recurring operational bottleneck. Reduced deployment friction, improved repeatability, and removed several high-risk manual steps.",
    tags: ["CI/CD", "automation", "operational tooling"],
    artifact: releaseAutomationArtifact,
    detail: {
      problem:
        "Manual release process spanning multiple teams, environments, and approval gates. High-risk steps performed by hand. Frequent rollbacks due to human error.",
      constraints:
        "Could not disrupt active release cadence during transition. Required backward compatibility with existing deployment targets.",
      approach:
        "Incremental automation of individual release stages. Built a lightweight orchestration layer that codified existing tribal knowledge into repeatable workflows.",
      outcome:
        "Release cycle reduced from days to hours. Manual error rate dropped significantly. On-call burden decreased measurably.",
    },
  },
  {
    title: "Platform Migration",
    summary:
      "Incremental migration of a legacy monolith to a maintainable service architecture. Focused on operational stability during transition — zero-downtime cutover with rollback capability at every stage.",
    tags: ["modernization", "distributed systems", "reliability"],
    artifact: stranglerRoutingArtifact,
    detail: {
      problem:
        "Aging monolith with growing operational fragility. Deployment risk increasing with each release. Developer velocity declining.",
      constraints:
        "Production traffic could not be interrupted. Team needed to ship features during migration. No greenfield luxury.",
      approach:
        "Strangler fig pattern. Extracted bounded contexts incrementally. Dual-write strategies for data migration with automated verification.",
      outcome:
        "Successful migration with zero production incidents. Deployment frequency increased. System maintainability improved substantially.",
    },
  },
  {
    title: "Observability Infrastructure",
    summary:
      "Designed and implemented a unified observability stack across distributed services. Structured logging, distributed tracing, and operational dashboards that reduced mean time to resolution.",
    tags: ["observability", "distributed systems", "operational tooling"],
    artifact: observabilityArtifact,
    detail: {
      problem:
        "Multiple services with inconsistent logging. No distributed tracing. Incident investigation relied on SSH and grep.",
      constraints:
        "Heterogeneous tech stack. Limited budget for third-party tooling. Team needed to adopt incrementally.",
      approach:
        "Standardized structured logging format. Implemented distributed tracing with context propagation. Built operational dashboards focused on actionable signals.",
      outcome:
        "Mean time to resolution reduced significantly. On-call engineers could diagnose issues without SSH access. Alert noise reduced through better signal quality.",
    },
  },
  {
    title: "Internal Developer Platform",
    summary:
      "Built internal tooling to reduce engineering friction — from environment provisioning to deployment workflows. Focused on removing repetitive operational work.",
    tags: ["developer experience", "automation", "internal tooling"],
    artifact: devPlatformArtifact,
    detail: {
      problem:
        "Engineers spending significant time on environment setup, configuration management, and manual deployment steps. Onboarding new developers took days.",
      constraints:
        "Small platform team. Solutions needed to be self-service and low-maintenance. Could not introduce significant new infrastructure.",
      approach:
        "Lightweight CLI tooling for common workflows. Templated environment provisioning. Self-service deployment pipelines with guardrails.",
      outcome:
        "Developer onboarding reduced to hours. Self-service deployment adoption reached high coverage. Platform team overhead decreased.",
    },
  },
];

export default function WorkPage() {
  return (
    <section className="pt-32 pb-16 px-8 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary mb-4 font-bold tracking-tight">
          Work
        </h1>
        <p className="text-xs font-mono text-text-tertiary mb-12">
          Engineering problems solved
        </p>

        <div className="space-y-16">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              summary={project.summary}
              tags={project.tags}
              artifact={project.artifact}
              headingLevel="h2"
              detail={project.detail}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
