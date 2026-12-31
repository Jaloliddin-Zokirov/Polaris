# Deploy guide

This guide puts the site online on Vercel from the GitHub repository. It needs a free Vercel account
(Hobby plan) and a GitHub account. No secret key, token or paid plan is needed. A domain name is
optional at first: Vercel gives the site a free `*.vercel.app` address.

Who does what: you create the accounts and connect the domain. The steps below are what to click.

## Before you start

- The code is on GitHub at `Jaloliddin-Zokirov/Polaris`, on the `main` branch.
- The build works on your computer: `npm install`, then `npm run build`.
- You know the public address the site will have (for example `https://example.com`), or you will
  use the `vercel.app` address first and change it later (step 6).

## 1. Create the Vercel account

1. Open https://vercel.com/signup and sign up with GitHub. This connects Vercel to your repositories.
2. When Vercel asks for the plan, choose **Hobby** (free).

## 2. Import the project

1. In the Vercel dashboard, choose **Add New… → Project**.
2. Find `Polaris` in the list and click **Import**. If it is not listed, choose **Adjust GitHub App
   Permissions** and allow Vercel to see that repository.
3. Vercel detects **Next.js** by itself. Leave **Framework Preset**, **Root Directory** (`./`) and
   **Build Command** as they are.
4. Open **Environment Variables** and add one variable (see step 3). Do this before the first deploy.

## 3. Set the public address (`SITE_URL`)

The site writes its address into page links, the sitemap and the share previews **at build time**.
So the variable must be set before the build runs.

| Name       | Value                                             | Environments        |
| ---------- | ------------------------------------------------- | ------------------- |
| `SITE_URL` | `https://your-domain.com` (no slash at the end)  | Production          |

If you do not have the domain yet, use the address Vercel shows after the first deploy, for example
`https://polaris-xyz.vercel.app`, and change the value later (step 6).

When `SITE_URL` is not set at all, a build on Vercel uses the project's production domain
(`VERCEL_PROJECT_PRODUCTION_URL`, which Vercel sets by itself). Anywhere else the links would point
to `localhost`, so set the variable there.

## 4. Check the Node.js version

1. Go to **Settings → General → Node.js Version** and choose **22.x**.
2. The project needs Node.js 22.12 or newer (`engines` in `package.json`).

## 5. Deploy

1. Click **Deploy**. The first build takes a few minutes.
2. When it finishes, Vercel shows the site address. Open it and go to the checks in the last section.

Every later push to `main` builds and publishes the site again. Pull requests get their own preview
address, which the **Preview** environment serves. Set `SITE_URL` there too if you want the previews
to show the right links.

## 6. Connect your own domain

1. In the project, go to **Settings → Domains**, type your domain (for example `example.com`) and
   click **Add**.
2. Vercel shows the DNS records to add at your domain registrar. Add them there. Vercel checks
   them automatically; this can take from a few minutes to a day.
3. Vercel asks whether `www.example.com` should redirect to `example.com`. Either choice works;
   pick one and keep it.
4. Go to **Settings → Environment Variables**, change `SITE_URL` to the final address
   (`https://example.com`), then open **Deployments**, choose the latest one, and click **Redeploy**.
   Without this step, the links and share previews still point to the old address.

## 7. Check after the first deploy

Open the site in a private browser window, so the saved language and game are not in the way.

- [ ] `https://your-domain/` redirects to one language, and the hub shows the world card.
- [ ] Each language works: `/en`, `/uz` and `/ru` show the hub in that language.
- [ ] Play the caravan from start to finish. The mini-games start and finish. The result page opens.
- [ ] Copy the result link and open it in another private window. It shows the result, in the
      language of the link.
- [ ] `/about` opens and the O\*NET credit is there.
- [ ] `/styleguide` shows a 404 page (the styleguide is not built for the public site).
- [ ] `https://your-domain/robots.txt` and `https://your-domain/sitemap.xml` open.
- [ ] Open the page source and look for `og:image` and `canonical`. Their addresses start with your
      domain, not with `localhost`.
- [ ] Check the link previews as described in `src/seo/README.md` (Telegram, LinkedIn, X).
- [ ] Open the site on a phone, or in the browser at a narrow width, and check that the text fits.

If a check fails, look at **Deployments → the latest one → Build Logs** and **Runtime Logs** in
Vercel. Then fix the code on your computer, push to `main`, and check again.

## If something goes wrong

- **The build fails with a Node.js version error:** set Node.js to 22.x (step 4) and redeploy.
- **Links or previews show `localhost`:** `SITE_URL` was missing or wrong at build time. Fix the
  variable and redeploy (a redeploy from the dashboard is enough).
- **The domain shows "Invalid configuration":** the DNS records at the registrar are not the ones
  Vercel shows. Copy them again.
