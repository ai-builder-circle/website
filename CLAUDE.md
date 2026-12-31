# CLAUDE.md: FORGE website

@AGENTS.md

Lasting rules for Claude Code when working in this repo.

## What this site is

The public site for **FORGE, a community of builders in Johannesburg**. Live at **https://forgecommunity.dev**, hosted on Vercel.

**The one goal:** a stranger believes FORGE is real and serious within about 40 seconds, then knows how to get in touch. If a change doesn't help with that, question it.

**Who visits**
- Partners and event organisers: "Are these people worth my time?"
- Employers and funders: "Is there calibre here?"
- People who want to join: "Can I be part of this?"

## Before you change anything

1. Read the code. This file was written from the original PRD, not from the live repo. **Where they disagree about structure or stack, the repo wins. Where they disagree about facts, this file wins.**
2. Planned stack: Next.js (App Router, TypeScript), Tailwind, `next/font`, `next/image`, Vercel. Check `package.json` before assuming.
3. Reuse the components, tokens and spacing already there. Don't redesign the site or add a dependency without asking.
4. Work on a branch and open a PR. Kananelo merges to `main`. Never push to `main`.

## Brand

| Element | Rule |
|---|---|
| Logo | **The wordmark only**: "FORGE / A COMMUNITY OF BUILDERS". Never the big "F" mark, and never an "F" in a box. Use the image file; don't recreate it in CSS. |
| Background | `#0A0A0A`; cards `#111113`; raised `#1A1A1E`; borders `#222228` |
| Ember | `#D94020` (hover `#B83518`), bright `#F56B2A`, warm `#FFB347`. **Accent only.** If something is orange, it should be the action or the one thing that matters. |
| Text | `#F0F0F0` headings, `#A0A0A8` body, `#C8C4BC` silver |
| Type | Outfit for headings, Inter for body |
| Radius | Cards 12px, buttons and inputs 10px |
| Motion | Restrained. Always respect `prefers-reduced-motion`. |
| Photos | Real ones, slightly desaturated, dark gradient under any text. No stock and no AI-generated people. |

`#55555E` fails contrast on black, so never use it for text people need to read.

## Voice

Direct, specific, short sentences. Say what happened and who did it.

- **Use:** builders, shipped, the room, proof of work, Johannesburg
- **Never use:** networking, like-minded, enthusiasts, innovators, passionate, excited to announce, leverage, synergy, ecosystem, "join our community"
- No exclamation marks. No apology for being selective.

## Content rules

1. **Never invent anything:** no numbers, quotes, partner logos, testimonials, dates or roles. If a fact isn't here or in the repo, ask.
2. **Don't over-promise.** Describe only what FORGE has already done. No promises of mentorship, jobs, certificates or regular workshops.
3. **Membership wording:** FORGE is invite-only, entry is by proof of work, and applications are closed for now. No join form or waitlist unless Kananelo asks for one.
4. **Taking part in an event is not a partnership.** Say "at GDG Pretoria DevFest", never "partnered with GDG" or "partnered with AWS".
5. **Don't describe FORGE's legal status.** Call it a community. Don't write "non-profit", "NPC" or "company".
6. **WeThinkCode_:** FORGE is separate from it. Don't imply it is a WeThinkCode_ programme or endorsed by them.

**Ask before publishing.** Only add something if it is in this file or already on the live site. That rule covers other hackathons, partners, internal documents and tools, future plans, and anyone's phone number, personal email or age.

**This repo may be public.** Anyone could read this file, commit messages and PR descriptions. Never put private information, passwords or unannounced plans in any of them.

## Quality bar

- Phone first. Check 375px, 768px and 1280px.
- Lighthouse 90+ for performance and accessibility.
- Every image has alt text that says what is happening. Headings in order. Visible focus.
- Images through `next/image` with real width and height, so nothing jumps.
- The build, lint and type checks pass before a PR.
