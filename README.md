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

1. Create a free project at supabase.com.
2. In the SQL editor, run `supabase/migrations/20261130000000_applications.sql`. This creates the `applications` table. The website can only *add* rows; nobody can read them except you, in the dashboard.
3. Copy `.env.example` to `.env.local` and fill in the project URL and publishable (anon) key. Add the same two variables in Vercel → Project → Settings → Environment Variables.

### "Someone joined" emails

1. Make a free account at resend.com and create an API key.
2. Deploy `supabase/functions/notify-signup` (Supabase dashboard → Edge Functions), and set the secrets `RESEND_API_KEY`, `NOTIFY_EMAIL` (your Gmail) and `WEBHOOK_SECRET` (any long random string).
3. In Database → Webhooks, add a webhook on **INSERT** into `applications` that calls the function. Add a header `x-webhook-secret` with the same random string.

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
