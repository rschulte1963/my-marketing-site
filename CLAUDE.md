# Bobby Schulte — Personal Brand Site

Personal brand website for Bobby Schulte ("Lessons from the Edge"). Deployed on Vercel from the GitHub repo. `main` is production.

## Stack
- Framework: Next.js (App Router, TypeScript, Tailwind CSS). Routes live in `app/`; shared UI in `components/`.
- Rendering: the site is content, so pages should be statically rendered. Don't add server actions, API routes, or client components unless a feature needs them (e.g. the Connect form). Default to Server Components.
- Content: page copy lives in MDX under `content/`. Edit copy there, not in components.
- Fonts: load with `next/font/google`, not a `<link>` tag.
- Images: use `next/image` for raster images.
- Hosting: Vercel (Git integration). Every branch gets a preview URL; merges to `main` go live.

## Commands
- `npm install`: install dependencies
- `npm run dev`: local dev server
- `npm run build`: production build. Run before every PR and fix any errors.
- `npm run lint`: lint

## Git workflow
- Never commit or push to `main`. It is protected on GitHub.
- For every change: create a branch (`feature/<short-name>` or `copy/<page>`), commit, push, and open a PR with `gh pr create`.
- PR description: what changed, which pages, anything I should check on the preview.
- I review the Vercel preview and merge. Do not merge PRs yourself.

## Site structure
Home, About/Story, Companies, Thinking (links to Substack), Speaking/Media, Connect (audience-specific CTAs).
- No portfolio/investments page. Don't add one.
- 1904 Labs appears only as a credibility marker, never as the hub. This is Bobby's site, not the studio's.
- Companies page: card/table layout with name, role, years, description, links.

## Brand
- Mark: RS monogram, outlined vector paths (no live font). Assets in `public/brand/`.
- Gradient: 155°, deep blue through cyan.
- Fonts (Google Fonts): Outfit 700 for the monogram only; Space Grotesk 400/500/600/700 for all text.
- Theme: dark.
- Design tokens (colors, gradient, fonts) live in the Tailwind theme and `app/globals.css`. Use them; don't hard-code new colors or fonts.

## Voice and copy
- Lead with conviction, not credentials. Positioning rests on 40+ years of pattern recognition and zero-to-one building.
- The outcome-based / AI-native conviction is autobiographical and earned. Present it that way.
- No inspirational filler, no hype words, no company promotion.
- Don't rewrite copy I've supplied unless I ask. If you think a line is weak, say so in the PR description.

## Links
- Substack: https://substack.com/@rschulte1963
- LinkedIn: https://www.linkedin.com/in/robertschulte/

## Quality checks before opening a PR
- `npm run build` passes.
- Pages render correctly at mobile and desktop widths.
- Images have alt text; pages have a title and meta description.
- No secrets or `.env` files committed. Env vars live in Vercel (`vercel env pull` for local).
