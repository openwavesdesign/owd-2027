# Open Waves Design website

Built with [Astro](https://astro.build). It's a static site, so there is no database or CMS to maintain.

## Put it online

1. Create a new GitHub repository and upload everything in this folder, including the files that start with a dot. Don't upload `node_modules` or `dist`.
2. In Vercel, choose **Add New > Project** and import the repository. Vercel should detect Astro. Leave the build settings as they are and deploy.
3. Check the preview address Vercel gives you, using the checklist below.
4. When you're ready to launch, add `openwavesdesign.com` under **Settings > Domains** and follow Vercel's DNS steps. Back up the WordPress site first. Leave your email (MX) DNS records alone.

Each time you change a file on GitHub, Vercel publishes the update.

## Add your photos

Put them in `src/assets/photos/` with these exact names. Use `.jpg`, `.png` or `.webp`. The labeled placeholders disappear as each photo is added, and Astro resizes them for you.

| File name | What to show | Shape | Smallest size | Where it appears |
|---|---|---|---|---|
| `craig-hero` | You, head and shoulders, smiling at the camera, plain background | Square, shown in a circle | 1200 x 1200 | Home, top |
| `craig-about` | You at your desk or in your studio | Portrait 4:5 | 1200 x 1500 | Home, "Hi, I'm Craig" |
| `craig-client` | You talking with a client over a laptop or notebook | Square | 1200 x 1200 | Services |
| `website-project` | A website in progress: sketches, a laptop, your hands | Portrait 4:5 | 1200 x 1500 | Website Projects |
| `jos-desserts` | Joanna's website or her cookies | Landscape 4:3 | 1600 x 1200 | Case Studies |
| `dan-tremblay-music` | Dan at the piano or his website | Landscape 4:3 | 1600 x 1200 | Case Studies |

Get permission from anyone who can be recognized, and from Joanna and Dan. If a photo shows something different from the description, update its alt text in `src/site.ts`.

## Check before you launch

- [ ] All six photos are in place. No "Photo to add" boxes are left.
- [ ] You're happy with the prices. They're drafts in `src/site.ts`.
- [ ] The contact form on `/contact/` loads, and a test message reaches HubSpot.
- [ ] The Calendly link opens your 15-minute Discovery Call.
- [ ] You've edited the six bubble answers so they match the advice you'd give.
- [ ] The text sounds like you, and everything on the Website Projects and Privacy pages is accurate.
- [ ] Old addresses such as `/pricing/` and `/portfolio/jos-desserts/` redirect correctly.
- [ ] Analytics is added if you want it. None is included. Update the Privacy page if you add it.

## Where to change things

| To change | Edit |
|---|---|
| Prices, booking link, email, phone, menu | `src/site.ts` |
| Home page | `src/pages/index.astro` |
| Other pages | `src/pages/` |
| Case studies | `src/data/case-studies/` (one Markdown file each) |
| Colors and fonts | `src/styles/global.css` |
| Redirects from the old site | `vercel.json` |

To add a case study, copy a Markdown file in `src/data/case-studies/`, then add its photo name to the list in `src/site.ts`.

## Movement

- On the home page, the question bubbles bob, the water in the example scores rolls, and the splash sweeps around your photo once.
- The waves under the home page hero, below the question bubbles, above "Hi, I'm Craig" and above the closing "Have a question" section roll slowly. The closing section is on most pages.
- The waves under the page titles on the other pages stay still.
- The **Pause motion** button stops all of it, and the choice is remembered.
- Nothing moves for visitors whose device is set to reduce motion.
- The bubble answers are drafts. Edit them near the top of `src/pages/index.astro`.

## Run it on your computer

You need Node 22.23.4 or later in the 22 series.

```sh
npm install
npm run dev      # preview at http://localhost:4321
npm run build    # production build
npm run photos   # list missing photos
```

## Old blog posts

The old posts aren't on this site. Their addresses redirect to the home page with temporary redirects, so you can bring posts back later.
