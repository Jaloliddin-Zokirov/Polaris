# SEO and link previews

- `site.ts`: the public address. Taken from the host (Netlify, Vercel) or from `SITE_URL`, at build
  time and at run time.
- `pageMetadata.ts`: title, description, canonical, hreflang and Open Graph of a listed page.
- `alternates.ts`: the hreflang set, also used by `app/sitemap.ts`.

The share images are the `opengraph-image.tsx` files; their parts are in `components/share/`.

## Check the link previews

On your machine:

1. `npm run build && npm start`
2. Open `http://localhost:3000/uz/opengraph-image` and, with a code from a finished play,
   `http://localhost:3000/uz/r/<code>/opengraph-image`.
3. View the source of a page and look for `og:title`, `og:description` and `og:image`.

After the site is online (build it with `SITE_URL=https://your-domain`):

1. Telegram: send the link to "Saved Messages". To refresh an old preview, send the link to
   @WebpageBot.
2. LinkedIn: paste the link into https://www.linkedin.com/post-inspector/.
3. X: paste the link into a new post and look at the card before posting (or delete the draft).
