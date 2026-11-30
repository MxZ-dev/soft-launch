# soft launch

The website for **soft launch**, a student-run workshop that gets students using AI for more than homework answers: build something weird, ship it, market it.

## Change the words

Almost everything you'd want to edit is in **`src/lib/site-config.ts`**:

- `loomId`: paste your Loom video ID once it's recorded. From `https://www.loom.com/share/abc123`, the ID is `abc123`. While it's empty, the "recording in progress" screen shows.
- `host.story`: your "how I started" story.
- `weirdIdeas`: the ideas in the marquee, the hero and the idea machine.

The FAQ is in `src/components/site/faq.tsx`.

## Run it on your computer

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Keep it private (password lock)

Set an environment variable `SITE_PASSWORD` (in `.env.local`, or in Vercel → Settings → Environment Variables). Anyone who opens the site then sees a "shh, this is still a soft launch" screen and needs the password. Once they've entered it, they stay in for 30 days.

**To go public:** delete `SITE_PASSWORD` in Vercel and redeploy. That's it.

## Sign-ups (Supabase)

Sign-ups are saved in the Supabase project **soft-launch** (`mjbangtrlfeglftdcurd`), in the `applications` table. The website can only *add* rows; nobody can read them through the website. To see sign-ups, open the Supabase dashboard → Table Editor → `applications`. Tick `contacted` once you've messaged someone.

The table's rules are in `supabase/migrations/`.

### "Someone joined" emails

Each sign-up is emailed through Resend (resend.com, free). In Vercel → Settings → Environment Variables, add:

- `RESEND_API_KEY`: from resend.com → API Keys.
- `NOTIFY_EMAIL`: the inbox that gets the emails. On Resend's free plan without your own domain, this must be the same email you signed up to Resend with.

Then redeploy. If these aren't set, sign-ups are still saved; you just don't get an email.

## What it's built with

- **Framework:** Next.js, Tailwind CSS.
- **Animation:** GSAP (+ ScrollTrigger), Lenis, Motion, Three.js (react-three-fiber).
- **Components:**
  - Magic UI (marquee, number ticker, confetti)
  - Motion Primitives (text loop, magnetic, tilt)
  - Retro UI (accordion)
  - Smooth UI (card swipe deck)
  - Kokonut UI (marker text)
  - Unlumen UI (scramble text)
  - Componentry (letter cascade)
- **Backgrounds:** SVG blobs and waves in the style of Haikei (`public/bg`).
- **Sounds:** Mixkit (free license, `public/sounds`).
