# CLAUDE.md

Guidance for Claude when working in this repository. Keep it short and update it as the project develops.

## Project overview

- Website for **881 Denim** (short form **881**), an independent fashion and vintage concept. Unique garments, sourced one by one, released in curated drops.
- Not a pure denim shop: denim is an important part of the range, but the identity must hold a broader selection of interesting fashion.
- Status (10 December 2026): the v5 design (all pages) is approved by the owner and is being built into the Liquid theme.
- Background: the owner's knowledge export (company, brand, audience, business model, products, marketing). It lives in `docs/kunskap/` (start with its `README.md`). Respect its markers [SAKNAS], [OSÄKERT], [VÄNTAR PÅ SVAR] and "Intern".

## Decisions so far

- Platform: **Shopify (Basic) with a custom Liquid theme**, built for simple administration and minimal maintenance. No headless setup, no Vercel.
- First drop on the site: **date not set**. The garments have not arrived; the owner guesses early January 2027 (25 December 2026). Do not show a date on the site until the owner confirms one.
- Design: the v5 design stays. `webbdemo/` is a static copy of it, shown on Vercel for review only. The store itself is still Shopify.
- Do not activate real payments or open the store for sale until the seller details, payment account and legal setup are confirmed by the owner.
- Unique items: stock is always 1. An item is listed in one place at a time (site first for 7 days, then Plick, Tradera or Vinted).
- Never mention Japan anywhere on the site (copy, product texts, alt texts, metadata).
- Write "hos oss", never "hos 881", in site copy. The owner has confirmed permission for the environment photos bundled in `assets/img-*.jpg` (10 December 2026). They are fallbacks: an image chosen in the theme editor always replaces them. Do not add other outside photos without the same confirmation.
- Never link between the site and Vinted. The owner sets all prices. Do not show the owner, partner, town or start year in brand copy.

## Working principles

- Do only what was asked. Do not start development or make design decisions that have not been agreed.
- Prefer small, focused changes that are easy to review.
- When something is unclear, ask before assuming.
- Do not invent facts about the business (prices, stock, brands, contact details).

## Communication preferences

- Reply in the language the user writes in (usually Swedish).
- Keep replies short and clear. Lead with the result or the question.
- Present open choices as a few options with a recommendation.

## Plugin and skill usage

- Use plugins and skills only when they clearly help the task at hand.
- Say which plugin or skill was used and why.
- Relied on:
  - Shopify plugin: `shopify-liquid` (theme code), `shopify-custom-data` (metafields and metaobjects), `shopify-use-shopify-cli` (preview, push, Theme Check), `shopify-onboarding-dev` (dev store and theme setup).
  - `frontend-design` for visual work; `design` skills for critique, accessibility review and UX copy.
  - `superpowers` for planning and verification, executed inline in the session.
  - Playwright for mobile screenshots and checkout-flow checks; `code-review` before each pull request.
- Not used here: the Vercel plugin, Hydrogen, Shopify Functions, checkout extensions, parallel subagents.

## Approval requirements

Ask for approval before:

- Making or changing any design decision (visual direction, layout, typography, colours).
- Choosing or changing the tech stack, hosting or third-party services.
- Merging to `main`, deploying, or anything that is public or hard to undo.
- Modifying files outside the scope of the current task.

## Development workflow

- Never commit directly to `main`. Work on a branch and open a pull request.
- The user reviews and merges every pull request.
- One topic per pull request, with a short description of what changed and why.
- _To be expanded: theme setup, preview and Theme Check steps once the theme work starts._
