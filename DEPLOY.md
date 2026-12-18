# Deploying Learn with Lawgically to Vercel

## 0. Before you start: set up Resend (5 minutes)

The contact form sends email through Resend.

1. Sign up at https://resend.com **using hasnanenawaz@gmail.com**.
   While the sender is `onboarding@resend.dev`, Resend only delivers to the email
   address that owns the account, so the account must be yours.
2. Go to **API Keys → Create API Key** (permission: *Sending access*). Copy the key
   (it starts with `re_`). You only see it once.
3. Later, for a nicer sender (e.g. `hello@hasnanenawaz.in`): **Domains → Add Domain**,
   add the DNS records Resend shows you at your domain provider, wait for
   "Verified", then change `CONTACT_FROM_EMAIL` in Vercel and redeploy.

## 1. Check the build on your computer

```bash
npm install
npm run build
```

It should finish with a list of routes and no errors.

## 2. Push the code to GitHub

The repo is already linked to `https://github.com/Hasnanenawaz/Learn-with-Lawgically`.

```bash
git add -A
git commit -m "Finish blog, podcast, contact, 404 and SEO; ready for Vercel"
git push origin main
```

(If your branch is called `master`, push that instead.)

Check that `.env.local` is **not** in the commit — it is gitignored.

## 3. Import the project into Vercel

1. Go to https://vercel.com/new and sign in with GitHub.
2. Find **Learn-with-Lawgically** and click **Import**.
   (If it isn't listed, click *Adjust GitHub App Permissions* and give Vercel access
   to the repo.)
3. Vercel detects **Next.js** automatically. Leave Build Command, Output Directory and
   Install Command on their defaults. Root Directory: leave as `./`.
4. Pick a project name. It becomes your address: `<name>.vercel.app`.
   Note: `lawgically.vercel.app` is your other project, so choose a different name
   (for example `learnwithlawgically`).

## 4. Add the environment variables

Still on the import screen, open **Environment Variables** and add:

| Name | Value |
| --- | --- |
| `RESEND_API_KEY` | the `re_…` key from step 0 |
| `CONTACT_TO_EMAIL` | `hasnanenawaz@gmail.com` |
| `CONTACT_FROM_EMAIL` | `onboarding@resend.dev` |

`NEXT_PUBLIC_SITE_URL` is optional at first: without it the site uses the project's
`*.vercel.app` production address automatically. Add it when you connect a custom
domain (step 7).

Click **Deploy**. The first build takes 1–2 minutes.

If you add or change a variable later: **Project → Settings → Environment Variables**,
then **Deployments → ⋯ on the latest → Redeploy**. Variables only apply to new builds.

## 5. Check the live site

Open the production URL and go through this list:

- [ ] Every menu item opens: Home, Resources, Blog, Podcast, AI & Law, About, Contact.
- [ ] On Home, click a blog card and an episode card; both open their own page.
- [ ] Blog: the category pills filter the posts.
- [ ] A made-up address (e.g. `/test-404`) shows the designed 404 page.
- [ ] Contact page: submit the empty form; every field shows an error.
- [ ] Contact page: send a real test message (wait a few seconds before sending).
      You should see "Message sent." and get the email at hasnanenawaz@gmail.com
      (check Spam the first time). Pressing reply should reply to the sender.
- [ ] `/sitemap.xml` lists your pages with your real domain.
- [ ] `/robots.txt` points to that sitemap.
- [ ] `/opengraph-image` shows the navy share image.
- [ ] Paste the site URL into https://www.opengraph.xyz (or a LinkedIn post draft)
      and check the preview card.
- [ ] Open the site on your phone: menu, cards and form all fit the screen.

If the form says "Email is not configured", `RESEND_API_KEY` is missing — add it and
redeploy. If it says "Something went wrong", open **Vercel → Project → Logs** and look
for a `[contact] Resend error` line.

## 6. Tell Google about the site (optional)

1. https://search.google.com/search-console → **Add property** → URL prefix → your URL.
2. Verify (the HTML tag option works; Vercel serves it after a redeploy).
3. **Sitemaps** → submit `sitemap.xml`.

## 7. Custom domain (optional)

1. **Project → Settings → Domains → Add** (e.g. `learn.hasnanenawaz.in`) and add the
   DNS record Vercel shows at your domain provider.
2. Add `NEXT_PUBLIC_SITE_URL` = `https://learn.hasnanenawaz.in` (no trailing slash).
3. Redeploy so the sitemap, canonical links and share previews use the new domain.

## Updating content later

Add or edit files in `content/` (see README → Content), commit and push. Vercel
rebuilds and publishes automatically in about a minute.
