# PitchRival ⚽

Online Football Management Game — built with HTML, CSS, JS + Express.

## Deploy in 5 minutes (GitHub + Render)

### Step 1 — Push to GitHub
1. Go to github.com → click **New repository**
2. Name it `pitchrival` → click **Create repository**
3. Upload all these files (drag and drop onto the GitHub page):
   - `server.js`
   - `package.json`
   - `public/index.html`
   - `public/style.css`
   - `public/game.js`

### Step 2 — Deploy on Render
1. Go to **render.com** → Sign up / Log in
2. Click **New** → **Web Service**
3. Connect your GitHub account → select the `pitchrival` repo
4. Fill in these settings:
   - **Name:** pitchrival
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
5. Click **Create Web Service**
6. Wait ~2 minutes → Render gives you a live URL like `pitchrival.onrender.com`

That's it! Share the URL and play from any browser.

## Game Features
- Club creation with colors & philosophy
- 12-team Premier Division league table
- Live auction room with countdown timer & rival bidding
- Squad builder with 5 formations & interactive pitch
- Full 90-minute match simulation with live commentary
