# VoiceCraft — Vercel Deployment Guide
## From zero to live link in about 20 minutes

---

## WHAT YOU NEED (all free)
- GitHub account — github.com
- Vercel account — vercel.com (sign up with GitHub)
- Anthropic API key — console.anthropic.com

---

## STEP 1 — Get Your Anthropic API Key

1. Go to console.anthropic.com
2. Sign in (same account as Claude)
3. Click "API Keys" in the left sidebar
4. Click "Create Key" — name it "VoiceCraft"
5. COPY IT NOW — you only see it once
6. Paste it somewhere safe temporarily

---

## STEP 2 — Create a GitHub Repository

1. Go to github.com and sign in
2. Click the "+" icon top right → "New repository"
3. Name it: voicecraft
4. Set to Public
5. Click "Create repository"
6. Leave this tab open

---

## STEP 3 — Upload Your Files

In your new GitHub repo, click "uploading an existing file" link.

Upload ALL files from the voicecraft-deploy folder in this exact structure:

```
voicecraft/
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
├── api/
│   └── chat.js
└── src/
    ├── main.jsx
    └── VoiceCraft.jsx
```

IMPORTANT: GitHub needs folders. To create folders when uploading:
- Click "Create new file"
- Type: api/chat.js (the slash creates the folder)
- Paste the contents of api/chat.js
- Repeat for src/main.jsx and src/VoiceCraft.jsx
- Upload index.html, package.json, vite.config.js, vercel.json directly

Click "Commit changes" after each file.

---

## STEP 4 — Deploy on Vercel

1. Go to vercel.com
2. Click "Add New Project"
3. Click "Import" next to your voicecraft repo
4. Vercel auto-detects Vite — leave all settings as-is
5. BEFORE clicking Deploy — click "Environment Variables"
6. Add this:
   - NAME:  ANTHROPIC_API_KEY
   - VALUE: (paste your API key from Step 1)
7. Click "Add"
8. NOW click "Deploy"

Vercel builds it in about 60 seconds.

---

## STEP 5 — Get Your Live Link

When it's done you'll see confetti and a URL like:
voicecraft-yourname.vercel.app

That's your live app. Share it anywhere.

---

## STEP 6 — Set Up Payments (Gumroad — free)

1. Go to gumroad.com and create a free account
2. Click "New Product" → "Digital Product"
3. Name: "VoiceCraft Creator Voice Map"
4. Price: $10
5. For the product file, upload a simple PDF explaining
   they'll receive their map inside the app
6. Copy your Gumroad product link

For now: when users complete Stage 6, direct them to
your Gumroad link to download/keep their map.

Future upgrade: we can build Gumroad's payment
confirmation directly into VoiceCraft to gate the
map automatically.

---

## TROUBLESHOOTING

Build fails?
→ Check that all files are in the right folders
→ Make sure ANTHROPIC_API_KEY is set in Vercel env vars

API not responding?
→ Go to Vercel dashboard → your project → Settings → Environment Variables
→ Confirm the key is there, redeploy

App loads but looks broken?
→ Check browser console for errors
→ Most common cause: a file is missing or in wrong folder

---

## YOUR LINKS TO BOOKMARK

- GitHub repo: github.com/YOURUSERNAME/voicecraft
- Vercel dashboard: vercel.app/dashboard
- Anthropic console: console.anthropic.com
- Gumroad dashboard: app.gumroad.com/dashboard

---

## NEXT STEPS AFTER LAUNCH

1. Post your VoiceCraft link on TikTok with your story
2. Set up Gumroad $10 payment for the Voice Map
3. Offer 1:1 follow-up sessions as the paid bridge
4. Every person who pays $10 is a potential coaching client

You built this. Now go share it.
— Kora
