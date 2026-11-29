THUNDER — Expanded Game Library

FILES
- index.html: page structure
- style.css: visual styling
- app.js: navigation, game library, favorites, SoundCloud player, and themes

INSTALL / UPDATE
1. Extract this ZIP.
2. Open your THUNDER GitHub repository on the main branch.
3. Choose Add file > Upload files.
4. Upload the four files in this folder directly to the repository root:
   index.html, style.css, app.js, README.txt
5. Commit the changes to main.
6. Wait for your hosting provider to redeploy, then hard-refresh the site (Ctrl+F5).

NOTES
- Favorites and theme preferences are saved in this browser only.
- Game cards try to open games inside the player. Some game sites block iframe embedding; use “Open in new tab” if one does not load.
- Availability and access to third-party game sites depend on those sites and your network.
- This project does not bypass school, workplace, or network restrictions.


NEW IN THIS BUILD
- Illustrated thumbnail-style game tiles (CSS artwork; no external thumbnail service required).
- Category filter chips and search.
- Recently played games saved in this browser.
- Fullscreen game-frame button (when the browser and game allow it).
- More distinctive seasonal/holiday background treatments.
- Cookie Clicker opens its official DashNet browser version; if embedding is blocked, use Open in new tab.
- Subway Surfers Web (Fan-made): this card opens an independently hosted, open-source Subway Surfers-inspired WebGL runner. It is not the official SYBO game. The upstream project lists an MIT license; its demo is hosted by the project author at https://subway-surfers-web.vercel.app/.


LATEST UPDATE
- Subway Surfers now points to the direct game folder URL, not the Frogies Arcade player page. The game files remain hosted by that external site.
- Cookie Clicker opens the original DashNet game in a new tab. This avoids third-party iframe restrictions and keeps the authentic game and its save behavior.
