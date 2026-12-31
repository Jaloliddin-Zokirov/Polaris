# src/app/[locale]

Pages, one folder per route: `page.tsx` (hub), `play/[world]/`, `r/[code]/` (result and its share image), `about/`. Each route folder is added by the ticket that builds it.

`not-found.tsx` is the site's own "not found" page. `[...rest]/` catches every address that no other route answers and sends it there, so the visitor never sees the Next.js default page.

`styleguide/` is a dev-only page that shows every design token and base component. It answers 404 in the built site.
