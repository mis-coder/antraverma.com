# antraverma.com

Personal site and the home of the free AI OS Starter Kit.

Built with Next.js 16 (App Router), React 19, Tailwind CSS v4 and TypeScript 7.
Deployed on Vercel. Originally forked from the
[Nextfolio](https://github.com/1msirius/Nextfolio) template, since heavily
reduced.

## Running it

`pnpm` is not bundled with Node 26 and corepack has been removed, so either
install pnpm globally (`npm i -g pnpm`) or prefix commands with `npx pnpm@10`.

```
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
pnpm typecheck  # tsc --noEmit, there is no CI
```

Copy `.env.example` to `.env.local` and fill both variables, or the email form
and the download will not work locally.

## Design system

The look is lifted from the daily dashboard in the `antra-os` repo
(`apps/dashboard/index.html`): cream ground, white cards with a 2px ink border
and a hard `0 4px 0` offset shadow, Poppins for headings, DM Sans for body.

**The site is light only.** There is no dark mode and no theme toggle. All tokens
live in the `@theme` block at the top of `app/globals.css`. Tailwind v4 is
CSS-first, so there is no `tailwind.config.js` and one should not be added.

Shared pieces live in `app/components/ui/`: `Card`, `Button`, `Chip`, `Eyebrow`.
Build pages out of those rather than re-deriving the borders and shadows.

## The kit download

`/productivity-os` gives the kit away in exchange for an email.

- The zip lives at `private/ai-os-starter-kit.zip`, deliberately **not** in
  `public/`, where its URL would be guessable and the email capture pointless.
- `app/api/subscribe` validates the address, forwards it to an n8n webhook, and
  returns a 15 minute HMAC-signed token. **This is the only file that knows
  about n8n.** Changing email provider means editing that one handler.
- `app/api/download` verifies the token and streams the file.
- `next.config.ts` carries `outputFileTracingIncludes` for `/api/download`.
  Without it the route works in dev and 500s on Vercel, because files outside
  `public/` are not traced into the serverless bundle.

This is friction, not protection. Anyone who downloads the zip can pass it on.
The point is to make the email the normal way in.

### Shipping a kit update

1. Rebuild the zip in `antra-os` and copy it over:
   `cp ../antra-os/outputs/products/my-ai-os-kit/ai-os-starter-kit.zip private/`
2. Add an entry to the top of `app/lib/kit-versions.ts`.
3. Commit and deploy.

Step 1 is the one that gets forgotten. The version history on the page is driven
by the array, not by the file, so they can silently disagree.

## Bringing the blog back

The MDX pipeline was removed in `3e5e5cb` because nothing imported it. It was
good work and it is all in git. To restore it, take the pages from `c234d79^`
(`git show c234d79^:app/blog/page.tsx`) and re-add `next-mdx-remote`,
`sugar-high`, `remark-math` and `rehype-katex`.

## Licence

MIT.
