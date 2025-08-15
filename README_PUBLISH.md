# Soccer in the Air — v7.4
HTML5/Canvas soccer game. SLS-style pitch, off-brand teams, auto-nearest control, hold-to-shoot, and trophy ceremony.

## Run locally
- Unzip and open `index.html` in Chrome/Edge/Firefox.

## Publish (choose one)

### A) GitHub Pages (free URL)
1. Create a **public repo** on GitHub (e.g., `soccer-in-the-air`).
2. Upload all files from this folder to the repo **root**.
3. Repo **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / root.
4. Wait ~1 minute. Your URL will be:  
   `https://<your-username>.github.io/<repo>/`

### B) Netlify (drag & drop, free)
1. Go to Netlify → **Add new site** → **Deploy manually**.
2. Drag the **unzipped** folder into the dropzone.
3. Get a URL like `https://<random>.netlify.app/` (you can rename it).  
   We include a `netlify.toml` for static hosting.

### C) Vercel (free)
1. Push the folder to GitHub.
2. Import to Vercel → Framework: **Other**, Build: **none**, Output dir: `.`
3. URL: `https://<project>.vercel.app/`

### D) itch.io (HTML5)
1. Create a new project → **Upload files** → upload the **zip**.
2. Select **“This file will be played in the browser.”**
3. Set viewport to **1100×650** (or responsive).

## Controls
WASD/Arrows move • Shift/SPRINT sprint • X pass (cycles) • Hold C to charge + release to shoot • Z defend • V slide.
*Auto control picks the teammate nearest to the ball.*

## Notes
- Off-brand team names only in UI; kits/legends mapped from canonical clubs.
- Trophy scene plays at full time; overlay shows result afterward.
