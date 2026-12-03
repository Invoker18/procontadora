# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Scroll reveals

Use `v-animate:fade-up` on elements that should reveal as they enter the viewport. Other
variants are `fade-down`, `fade-left`, `fade-right`, `fade`, `zoom` (or `zoom-in`),
`zoom-out`, and `flip-up`. Options are passed in milliseconds, for example
`v-animate:fade-up="{ duration: 700, delay: 100, threshold: 0.15 }"`.

Reveals play once, only for elements initially below the viewport. GSAP is initialized on
demand near the first reveal (Nuxt may prefetch its chunk earlier); content remains visible
without JavaScript, with reduced motion, or if GSAP fails to load. Keep essential
above-the-fold content outside reveal animations.

## Hero video

The hero passes a temporary YouTube video ID to `app/components/HeroVideo.vue` in development
only. The component loads the preview thumbnail from YouTube before interaction and mounts
the Nuxt Scripts YouTube facade after the visitor presses play, using YouTube's
privacy-enhanced player. Production shows a placeholder until the final video is supplied; replace
the test ID and enable the player for production only after confirming the video and privacy
notice. Review the component's test-specific labels when enabling the final video.

## Calculators

The calculator directory and sitemap use the definitions in
`app/utils/calculators.ts`. The detail page matches the URL slug against that list and renders the matching
calculator; unknown slugs return 404. Invoice calculators are available separately
for RESICO and business/professional income; the former combined URL offers links
to both. Their shared calculation assumes full payment by a legal entity and
follows the supplied HTML, including 0% ISR for business commissions and no IVA
withholding when the selected IVA is zero or exempt. These assumptions require
fiscal review. To add another
calculator, extend the definition types and list, implement its component and
calculation logic, and update the detail page to select the corresponding component.
Run `node --experimental-strip-types --test tests/invoice-calculator.test.mjs` to
check the invoice activity defaults and direct and inverse calculation rules.
The RESICO tool estimates monthly and annual ISR using the rate tables in articles
113-E and 113-F, with user-entered withholdings and, for the annual calculation,
monthly payments. It does not determine eligibility, filing obligations, special
treatments, or the final amount payable. Review its rates and limitations against
current tax rules before changing or relying on it. Keep the example and guidance in
`app/components/ResicoCalculator.vue` consistent with the calculation and have fiscal
content reviewed against current official sources before publication.

## SEO and deployment

The canonical domain is `https://www.procontadora.com`. Remove any outdated
`NUXT_SITE_URL` override or set it to that origin in the production environment
(and at build time if prerendering). Configure HTTPS and permanent redirects from
`https://procontadora.com`, `https://procontadora.vercel.app`, and other domain aliases
to the canonical domain at the hosting layer, preserving the path and query string.
Verify the new property in Google Search Console and submit `/sitemap.xml`. Set
`NUXT_SITE_ENV=staging` on preview deployments to prevent indexing. Do not set it to
`production` for previews.

`@nuxtjs/seo` generates `/robots.txt`, canonical URLs, and Schema.org data. The sitemap
includes the calculator routes from `app/utils/calculators.ts`; the privacy notice retains
its existing `noindex` policy. Update `public/og-image.png` and its matching alt-text file
when the brand changes. It is a static image, so social previews need no image-rendering
service. Replace the footer's generic social links and placeholder telephone number with
verified business details before publishing; they are deliberately excluded from schema.
The favicon links are configured in `nuxt.config.ts`; when replacing the icon assets,
update their version query strings there and in `public/site.webmanifest` to help browsers
refresh cached icons. Nuxt UI's primary color is configured in `app/app.config.ts`.

After deployment, inspect the homepage and calculator URLs in Search Console, submit
the sitemap, and track queries, impressions, clicks, and position by page. Test Core
Web Vitals with PageSpeed Insights. If the business is eligible, complete its Google
Business Profile using verified details and genuine reviews. Rankings and indexing
cannot be guaranteed.

## Contact form email

Configure these server-only runtime variables to deliver contact form submissions through Resend:

- `NUXT_RESEND_API_KEY` or `RESEND_API_KEY`: Resend API key.
- `NUXT_RESEND_FROM_EMAIL`: verified sender, for example `PRO Contadora <contact@your-domain.com>`.
- `NUXT_CONTACT_EMAIL`: inbox that should receive contact form submissions.

`RESEND_API_KEY` is supported at runtime in every environment, including Vercel. If both key
variables are set, `NUXT_RESEND_API_KEY` takes precedence. In development, the sender and inbox
default to the Resend onboarding sender and the development inbox used by this project; they can
be overridden with `RESEND_FROM_EMAIL` and `CONTACT_EMAIL` (or their `NUXT_` equivalents).
Production has no sender or recipient defaults: configure `NUXT_RESEND_FROM_EMAIL` and
`NUXT_CONTACT_EMAIL` alongside either key variable. Never expose the API key to the browser.

## Financial indicators

Set `NUXT_BANXICO_API_KEY` or `BANXICO_API_KEY` to the Banxico API key in the deployment
environment. Both work at runtime in every environment; if both are set,
`NUXT_BANXICO_API_KEY` takes precedence. Redeploy after updating environment variables,
then verify that the financial indicators load. Keep the key server-only.
