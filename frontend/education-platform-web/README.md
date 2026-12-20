# Glodin United Organization Website

Responsive public-facing website for the United Organization for Global Development and Innovation (Glodin United).

## Technology

- Angular 20 standalone application and Angular Router
- TypeScript with strict compiler settings
- SCSS design system without a component-library look
- Responsive navigation and page layouts

## Local development

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm start
```

Open the local URL printed by Angular CLI. Create a production build with:

```bash
npm run build
```

## Current scope

The current frontend is a presentation layer. It does not contain authentication, a CMS, forms that submit data, API integration, analytics, or persistence. Page content is centralized in `src/app/site-content.ts` so it can later be replaced by API-backed content.

## Planned integration boundary

The public website should consume a versioned API contract rather than depend on backend implementation details. If the backend is implemented in Kotlin, define canonical DTOs and validation in the backend and publish an OpenAPI 3 contract. Generate TypeScript client types from that contract. This provides one authoritative data contract across Kotlin and TypeScript without attempting to share runtime classes across incompatible platforms.

The repository currently contains an ASP.NET Core/.NET backend scaffold and an accepted architecture decision for C# and Angular. The Kotlin backend proposal is therefore not yet reflected in backend code or architecture records. Resolve that decision before implementing API integration.

## Content and publication safeguards

- Public copy is deliberately cautious and does not invent completed projects, appointed officers, or registered status.
- The organization is described as being in formation.
- The legal notice and privacy page are explicit placeholders. They must be completed and reviewed before the website is published.
- The current design uses a text wordmark as a temporary brand treatment. Replace it with approved brand assets when available.
