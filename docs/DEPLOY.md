# Deploy guide

The site runs on Netlify, built from the GitHub repository. It needs a free Netlify account and a
GitHub account. No secret key, token or paid plan is needed. A domain name is optional at first:
Netlify gives the site a free `*.netlify.app` address.

Who does what: you create the accounts and connect the domain. The steps below are what to click.
Netlify renames its menus from time to time; the names here are the ones of the end of 2026.

## Before you start

- The code is on GitHub at `Jaloliddin-Zokirov/Polaris`, on the `main` branch.
- The build works on your computer: `npm install`, then `npm run build`.

## 1. Create the Netlify account

Open https://app.netlify.com/signup and sign up with GitHub. Choose the free plan.

## 2. Import the project

1. In the Netlify dashboard, choose **Add new project → Import an existing project → GitHub**.
2. Pick `Polaris`. If it is not listed, allow Netlify to see that repository in the GitHub window
   that opens.
3. Netlify detects **Next.js** by itself. Leave the build command (`npm run build`) and the publish
   directory as they are. The project needs no `netlify.toml` and no plugin installed by hand.
4. Click **Deploy**. The first build takes a few minutes.

Every later push to `main` builds and publishes the site again. Pull requests get their own preview
address.

## 3. The public address needs no setting

The site writes its address into page links, the sitemap and the share previews. On Netlify it
reads that address from the `URL` variable, which Netlify sets by itself: the `*.netlify.app`
address at first, and your own domain once it is connected (`src/seo/site.ts`).

Set `SITE_URL` only to overrule that, for example when the site must name a different domain than
the one Netlify calls primary: **Project configuration → Environment variables → Add a variable**,
name `SITE_URL`, value `https://your-domain.com` (no slash at the end), for all scopes. Then deploy
again, because a new value only reaches a new deploy.

Preview deploys of pull requests also name the main address in their links. That is intended: a
preview should not be shared as if it were the site.

## 4. The Node.js version

The file `.nvmrc` in the repository tells Netlify to build with Node.js 22. The project needs 22.12
or newer (`engines` in `package.json`). Nothing to click.

## 5. Connect your own domain

1. In the project, go to **Domain management → Add a domain** and type your domain (for example
   `example.com`).
2. Netlify shows the DNS records to add at your domain registrar, or offers to manage the DNS
   itself. Add the records there. Netlify checks them and issues the HTTPS certificate by itself;
   this can take from a few minutes to a day.
3. Make your domain the **primary domain**. Netlify then redirects the `*.netlify.app` address to
   it.
4. Open **Deploys → Trigger deploy → Deploy project**. Without this step the links and share
   previews still name the old address, because the address is written when the site is built.

## 6. Check after a deploy

Open the site in a private browser window, so the saved language and game are not in the way.

- [ ] `https://your-domain/` redirects to one language, and the hub shows the world card.
- [ ] Each language works: `/en`, `/uz` and `/ru` show the hub in that language.
- [ ] Play the caravan from start to finish. The mini-games start and finish. The result page opens.
- [ ] Copy the result link and open it in another private window. It shows the result, in the
      language of the link.
- [ ] `/about` opens and the O\*NET credit is there.
- [ ] `/uz/no-such-page` shows the site's own "not found" page in Uzbek. `/styleguide` shows it too
      (the styleguide is not built for the public site).
- [ ] `https://your-domain/robots.txt` and `https://your-domain/sitemap.xml` open, and the addresses
      inside them start with your domain.
- [ ] Open the page source of the hub and of a result page and look for `og:image` and `canonical`.
      Their addresses start with your domain, not with `localhost`.
- [ ] Open the `og:image` address of a result page. It shows the star map of that result.
- [ ] Check the link previews as described in `src/seo/README.md` (Telegram, LinkedIn, X).
- [ ] Open the site on a phone, or in the browser at a narrow width, and check that the text fits.

If a check fails, look at **Deploys → the latest one** for the build log, and at **Logs →
Functions** for what happened on a visit. Then fix the code on your computer, push to `main`, and
check again.

## If something goes wrong

- **The build fails with a Node.js version error:** check that `.nvmrc` is in the repository and
  says `22`. A `NODE_VERSION` variable in Netlify overrules the file; remove it or set it to `22`.
- **Links or previews show `localhost`:** the deploy was built before the site read Netlify's
  address (before 2027), or `SITE_URL` is set to a wrong value. Remove or fix the variable
  and deploy again.
- **Links show the `netlify.app` address after the domain was connected:** the domain is not the
  primary one, or no deploy ran since (step 5).
- **A result's share image does not load:** open its address directly and read the message, then
  look at **Logs → Functions**. The image is drawn on each visit, so this is the first place where
  a host-specific problem would show.

## Moving to another host

Nothing in the code is tied to Netlify. On Vercel the address is read from
`VERCEL_PROJECT_PRODUCTION_URL` in the same way. On any other host set `SITE_URL` where the site is
built and where it runs.
