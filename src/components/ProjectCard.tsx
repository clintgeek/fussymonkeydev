"use client";

import { useState } from "react";
import Image from "next/image";

interface ProjectCardProps {
  title: string;
  summary: string;
  tags: string[];
  imageSrc?: string;
  imageAlt?: string;
  artifact?: React.ReactNode;
  headingLevel?: "h2" | "h3";
  detail?: {
    problem: string;
    constraints: string;
    approach: string;
    outcome: string;
  };
}

export function ProjectCard({
  title,
  summary,
  tags,
  imageSrc,
  imageAlt,
  artifact,
  headingLevel = "h3",
  detail,
}: ProjectCardProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const Heading = headingLevel;

  return (
    <>
      <article className="group border-b border-border-subtle/30 pb-12 mb-12 last:border-b-0 last:pb-0 last:mb-0">
        {/* Screenshot / Artifact area */}
        {artifact ? (
          <div className="w-full mb-6 border-l border-accent/20 pl-6 py-2 overflow-x-auto">
            {artifact}
          </div>
        ) : imageSrc ? (
          <button
            onClick={() => setLightboxOpen(true)}
            className="block w-full mb-6 overflow-hidden rounded border border-border-subtle cursor-zoom-in focus-visible:outline-2 focus-visible:outline-accent focus-visible:outline-offset-2"
            aria-label={`View full screenshot of ${title}`}
          >
            <Image
              src={imageSrc}
              alt={imageAlt || title}
              width={800}
              height={450}
              className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.01]"
            />
          </button>
        ) : (
          <div className="w-full aspect-video mb-6 rounded border border-border-subtle bg-bg-secondary flex items-center justify-center">
            <span className="text-xs font-mono text-text-tertiary">
              [Project Screenshot — TODO]
            </span>
          </div>
        )}

        {/* Title */}
        <Heading className={`font-serif text-text-primary font-semibold tracking-tight ${
          headingLevel === "h2" ? "text-3xl sm:text-4xl mb-4" : "text-2xl mb-3"
        }`}>
          {title}
        </Heading>

        {/* Summary */}
        <p className="text-base text-text-secondary leading-relaxed mb-6 max-w-3xl">
          {summary}
        </p>

        {/* Detail grid */}
        {detail && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 mb-8">
            <div>
              <h4 className="text-xs font-mono text-text-tertiary mb-1 font-semibold text-text-tertiary/90">
                Problem
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                {detail.problem}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-mono text-text-tertiary mb-1 font-semibold text-text-tertiary/90">
                Constraints
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                {detail.constraints}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-mono text-text-tertiary mb-1 font-semibold text-text-tertiary/90">
                Approach
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                {detail.approach}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-mono text-text-tertiary mb-1 font-semibold text-text-tertiary/90">
                Outcome
              </h4>
              <p className="text-sm text-text-secondary leading-relaxed">
                {detail.outcome}
              </p>
            </div>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono text-text-tertiary"
            >
              {tag}
            </span>
          ))}
        </div>
      </article>

      {/* Lightbox */}
      {lightboxOpen && imageSrc && (
        <Lightbox
          src={imageSrc}
          alt={imageAlt || title}
          onClose={() => setLightboxOpen(false)}
        />
      )}
    </>
  );
}

/* ─── Inline Lightbox ─── */

interface LightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
}

function Lightbox({ src, alt, onClose }: LightboxProps) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary/90 backdrop-blur-sm p-4 animate-[fadeIn_0.15s_ease-out]"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={`Full view: ${alt}`}
      tabIndex={-1}
      ref={(el) => el?.focus()}
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-text-tertiary hover:text-text-primary transition-colors text-sm font-mono"
        aria-label="Close lightbox"
      >
        ESC
      </button>
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        className="max-w-full max-h-[85vh] w-auto h-auto rounded border border-border-subtle"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  );
}
