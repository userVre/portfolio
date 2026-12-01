# Assumptions and launch notes

- The new site is isolated in `portfolio-v2`; the pre-existing, modified workspace project was left untouched.
- No preferred domain was supplied, so `https://example.com` remains in canonical, sitemap and metadata fields until a real domain is chosen.
- The clinic and riad names are fictional concepts. Their illustrations, maps, avatars and share cards are original locally produced artwork; the site does not fetch external imagery.
- WhatsApp links use the supplied number and language-specific messages. Portfolio and demo forms only prepare links locally; they do not send form data to a server.
- Demo details such as the clinic, team, map, guesthouse, room descriptions and location are fictional and labeled as demo content. No prices, real reviews, clients, addresses or opening hours are claimed.
- The local package install was blocked by unavailable registry metadata. For the successful build I used the matching Next.js, React and TypeScript packages already cached in the parent workspace. `portfolio-v2` has no generated lockfile yet; Vercel will need to resolve its declared packages during deployment.
- No redistributable local font files were available in the project. System sans-serif fallbacks are used; obtain and bundle properly licensed Latin and Arabic font files before launch if a specific bundled typeface is required.
- Motion uses CSS transforms, opacity, and keyframes; the hero language rotation is disabled for reduced-motion preferences. GSAP is not included in this isolated build.
- The visual QA browser could not be attached to this export, so responsive screenshots, the full link/form interaction pass and Lighthouse scores are still unverified. The build and static output were verified locally.
- Vercel deployment is pending API connectivity and project/account access; no deployment has been made.
