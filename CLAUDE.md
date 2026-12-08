# CLAUDE.md

Guidance for Claude when working in this repository. Keep it short and update it as the project develops.

## Project overview

- Website for **881**, an independent fashion concept and reselling business.
- Status: early planning. No design direction, tech stack or structure has been decided yet.
- Background lives in `README.md`.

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
- _To be expanded: which plugins and skills this project relies on._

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
- _To be expanded: setup, build, test and deploy steps once a stack is chosen._
