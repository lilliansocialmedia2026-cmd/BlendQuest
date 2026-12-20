# BlendQuest PWA

A free-to-host, installable Progressive Web App prototype for learning Python and game development with Byte.

## Run locally
For service-worker/offline testing, serve this folder over localhost (not by opening `index.html` directly).

With Python installed:
```bash
python -m http.server 8080
```
Then open http://localhost:8080

## Install on a phone
1. Deploy the folder to an HTTPS static host.
2. Open the deployed URL in Safari (iPhone) or Chrome (Android).
3. Use Share → Add to Home Screen (iPhone), or browser menu → Install app / Add to Home screen (Android).

## Free hosting options
GitHub Pages can host static files for free. Other providers may have free tiers and limits. A public HTTPS deployment is required for PWA installation and service workers.

## Current prototype features
- English/Arabic language toggle (starter interface translations)
- Responsive home dashboard and adventure map
- Byte mascot and selectable skins (XP unlocks)
- Eight introductory coding lessons with explanations and answer feedback
- Bug Detective, Logic Lab and a playable Metro Rush mini-game
- XP, gems, ranks and local project idea notebook
- Local progress storage and offline app shell caching

## Important limitations
- This is a working PWA starter/prototype, not a finished commercial learning platform.
- Progress is stored locally in the current browser/device. Supabase authentication and cloud sync are not configured.
- The code challenges are educational examples; this app does not execute arbitrary Python or Blender `bpy` scripts.
- Advanced enemy AI, full 3D worlds, complete curriculum, project code editor/export, recorded audio and store submissions are future development stages.
- App Store / Google Play listing is separate. A PWA can be installed from a website without store publication.
