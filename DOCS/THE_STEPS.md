# THE_STEPS.md — FussyMonkey.dev Implementation Guide

# Purpose

This document exists to constrain implementation drift.

The goal is NOT to “be creative.”

The goal is to faithfully implement the design and brand philosophy defined in `THE_PLAN.md`.

If implementation decisions are unclear:

- prefer restraint
- prefer simplicity
- prefer readability
- prefer operational realism
- prefer calm over flashy
- prefer understated over impressive

This project should feel like:

> an experienced engineering practice

NOT:

> a startup landing page

---

# Critical Constraints

## DO NOT ALLOW

The implementation MUST NOT drift into:

- startup SaaS aesthetics
- agency design patterns
- marketing funnel behavior
- “founder mode” energy
- AI hype branding
- conversion optimization gimmicks
- growth-hacker UI patterns
- dashboard-style layouts
- over-animated experiences
- giant gradients
- glassmorphism-heavy design
- influencer/devrel aesthetics

---

# NEVER USE LANGUAGE LIKE

- transformative
- visionary
- disruptive
- world-class
- scalable solutions
- customer-centric innovation
- cutting-edge
- digital transformation
- leverage innovation
- synergy
- 10x
- AI-native paradigm

---

# IMPORTANT COPYWRITING RULE

If implementation requires copy that has not yet been finalized:

DO NOT invent startup-style marketing language.

Instead:

- use obvious placeholders
- use TODO blocks
- use temporary neutral copy
- continue implementation
- revisit copy at the end

Placeholder copy is preferable to bad marketing copy.

---

# Technology Stack

## Framework

- Next.js (App Router)
- TypeScript required

---

# Styling

## Primary Styling System

- Tailwind CSS

---

## shadcn/ui Usage

shadcn/ui may be used sparingly for:

- dialog/modal primitives
- buttons
- accessibility helpers

DO NOT build the site using generic shadcn SaaS patterns.

Avoid:

- dashboard cards everywhere
- enterprise admin aesthetics
- giant component-library feel

---

# Content Architecture

## Notes System

Use MDX-based notes architecture.

Requirements:

- markdown support
- syntax highlighting
- frontmatter metadata
- tags
- publication date support

Notes are NOT a blog.

They are:

> engineering field notes

---

# Deployment

## Deployment Philosophy

Keep deployment simple and operationally practical.

Requirements:

- Dockerized Next.js app
- local docker-compose deployment
- reverse proxied through NGINX
- no unnecessary orchestration complexity

---

## Docker Guidance

Keep the container setup simple.

This is a website, not a distributed platform.

Recommended:

- multistage Docker build
- production Node runtime
- exposed internal port
- compose-based local deployment

DO NOT introduce:

- Kubernetes
- Terraform
- service mesh complexity
- unnecessary cloud architecture

---

# Design Philosophy

## Keywords

- restrained
- calm
- editorial
- operational
- technical
- understated
- human
- warm but professional

---

# Emotional Target

Users should leave thinking:

> “This person has probably solved difficult production problems before.”

NOT:

> “This startup wants venture capital.”

---

# Layout Philosophy

## General Layout Rules

Use:

- large whitespace
- calm pacing
- restrained density
- intentional hierarchy

Avoid:

- overly dense layouts
- giant walls of text
- overpacked interfaces
- visual clutter

---

# Navigation

## Top Navigation

Navigation should be:

- sticky
- subtle
- low-height
- lightly translucent
- minimally distracting

Recommended nav items:

- Work
- Notes
- About
- GitHub
- Contact

DO NOT include:

- Services
- Pricing
- Book a Call
- Schedule Consultation

---

# Homepage Structure

## Homepage Goal

Homepage should quickly establish:

- operational credibility
- engineering maturity
- technical capability
- calm confidence

The homepage should remain concise.

Detailed content belongs on dedicated pages.

---

# Hero Section

## Hero Philosophy

Hero should be:

- left-aligned
- editorial
- restrained
- readable
- confident without theatrics

---

## Hero Content

Hero should include:

- site identity
- concise positioning statement
- small supporting statement
- minimal CTA links

---

## Hero Constraints

DO NOT:

- use giant marketing slogans
- stack oversized buzzwords
- use startup CTA patterns
- create conversion-focused layouts

---

# Motion Philosophy

## Motion Rules

Motion should feel:

- subtle
- smooth
- low-distraction
- intentional

Allowed:

- slight hover lifts
- subtle opacity transitions
- restrained scaling
- tasteful modal animation

Avoid:

- dramatic entrance animations
- scroll hijacking
- cinematic motion
- excessive parallax
- motion-heavy experiences

---

# JavaScript Philosophy

JavaScript is a tool, not a weapon.

Requirements:

- minimize unnecessary client-side complexity
- avoid animation-heavy implementations
- prefer simple interactions
- keep hydration minimal where possible
- avoid unnecessary dependencies

---

# Mobile Philosophy

## Mobile Design Goals

Mobile should feel:

- intentional
- calm
- fully supported
- consistent with desktop brand identity

DO NOT:

- redesign the entire experience for mobile
- collapse everything into giant stacked cards
- introduce mobile gimmicks

Simplify visuals while preserving hierarchy.

---

# Typography

## Typography Goals

Typography should feel:

- mature
- readable
- editorial
- technical without being cold

---

## Heading Direction

Use:

- serif or semi-serif headings

---

## Body Copy

Use:

- Inter or equivalent modern sans-serif

---

## Technical Metadata

Use monospace sparingly for:

- metadata
- labels
- tags
- subtle technical accents

Recommended:

- JetBrains Mono

---

# Color Philosophy

## Background

Use:

- deep slate / near-black palette

Examples:

- #020617
- slate-950 variants

---

## Accent Usage

Accent color usage should be restrained.

Allowed:

- links
- hover states
- subtle highlights
- metadata accents

Avoid:

- giant gradients
- glowing UI overload
- visual noise
- attention-seeking effects

---

# Background Texture

Use:

- subtle grid texture
- faint visual texture
- restrained technical atmosphere

Keep this subtle.

The background should support content, not dominate it.

---

# Work Section

## Homepage Work Section

Homepage should show:

- 2–3 featured projects only

Additional projects belong on `/work`.

---

# Work Page Philosophy

The `/work` page should feel like:

> lightweight engineering dossiers

NOT:

- marketing case studies
- startup portfolio pages
- Dribbble galleries

---

# Project Card Structure

Project cards should include:

- raw UI screenshot
- concise operational summary
- small metadata row
- restrained styling

---

# Screenshot Philosophy

Use:

- real UI captures
- realistic interfaces
- operationally believable visuals

Avoid:

- fake device mockups
- floating iPhones
- hyper-polished SaaS renders
- unrealistic marketing imagery

---

# Image Behavior

Project screenshots should support:

- lightbox modal expansion
- smooth open/close transitions
- keyboard accessibility
- escape-to-close

Existing portfolio lightbox interaction style is a good reference.

---

# Notes Philosophy

## IMPORTANT

Notes are NOT:

- content marketing
- SEO strategy
- engagement bait
- tutorial spam
- “thought leadership”

Notes ARE:

> engineering field notes

---

# Notes Tone

Notes should feel like:

- operational observations
- implementation lessons
- engineering tradeoffs
- modernization insights
- workflow experiments
- practical systems thinking

---

# Notes Length

Preferred note lengths:

- mostly short
- occasionally medium-depth

Avoid giant essays unless truly necessary.

---

# Code Blocks

Notes should support:

- syntax-highlighted code blocks
- terminal snippets
- inline technical references

---

# Syntax Highlighting

Syntax highlighting should be:

- restrained
- readable
- low-noise

Avoid:

- rainbow IDE aesthetics
- excessive color saturation

---

# Metadata

Notes metadata should include:

- publication date
- tags

Avoid:

- reading time
- clap/reaction systems
- engagement metrics

---

# About Page

## About Philosophy

The About page should:

- remain concise
- feel human
- allow slightly more warmth
- preserve professional restraint

This is NOT an autobiography.

---

# Personality Calibration

## Desired Personality

The site should feel:

- warm but restrained
- technically credible
- slightly irreverent
- approachable
- thoughtful
- lived-in
- quietly funny at times

---

# Good Personality Examples

Allowed tone examples:

- “Edge cases are just normal operations.”
- “Handcrafted code. Mildly obsessive.”
- “Operationally reliable beats theoretically elegant.”
- “Systems that continue working long after the heroics wear off.”

---

# Personality Constraints

Avoid:

- meme humor
- internet snark
- “quirky dev” energy
- try-hard cleverness
- startup irony
- forced jokes

The personality should feel natural, not performed.

---

# Footer Philosophy

Footer SHOULD include:

- subtle human detail
- small technical personality
- understated tooling references

Examples:

- hardware
- keyboard
- OS
- daily-driver tooling

This humanizes the site.

---

# Contact Philosophy

Contact should feel:

- available
- calm
- low-pressure

Use:

- mailto links
- copyable email
- GitHub
- LinkedIn

Avoid:

- giant contact forms
- CRM workflows
- lead funnels
- conversion tactics

---

# Accessibility

Requirements:

- keyboard accessibility
- readable contrast
- semantic HTML
- reduced motion support
- accessible modal interactions

Accessibility should be strong and practical.

---

# Performance Philosophy

Requirements:

- avoid dependency bloat
- minimize unnecessary JavaScript
- optimize image usage
- maintain strong Lighthouse performance
- prefer simplicity over abstraction

---

# Anti-Patterns Checklist

If implementation starts looking like any of the following, stop and revise:

- startup landing page
- AI SaaS product
- dev influencer website
- agency portfolio
- dashboard UI
- gradient-heavy Dribbble clone
- “founder mode” branding
- overanimated frontend showcase

---

# Final Brand Check

Before considering implementation complete, validate:

Does the site feel like:

> an experienced engineering operator with an independent practice

OR does it feel like:

> a startup trying to look impressive?

If it feels like the second one, simplify it.