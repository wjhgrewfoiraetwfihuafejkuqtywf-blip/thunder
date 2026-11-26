# THUNDER

A static gaming hub starter built with HTML, CSS, and vanilla JavaScript.

## Run it
1. Extract the ZIP.
2. Open `index.html` in a browser to test locally.
3. To publish, upload the three site files (`index.html`, `style.css`, `app.js`) to a GitHub repository and connect that repository to Cloudflare Pages.
4. For Cloudflare Pages, use no framework, no build command, and `/` as the output directory.

## Included
- Responsive dashboard and game directory with search and category filters
- Favorites saved in the browser
- Six accent themes and reduced-motion setting
- SoundCloud embed: paste a public SoundCloud track or playlist URL
- EmulatorJS loader: choose a compatible local ROM file and a system core
- Search launcher for Bing, Google, or DuckDuckGo
- Funny rotating loading messages

## Notes
- This is a static frontend. Favorites and preferences are stored in the current browser only; they are not synced between devices.
- Game links open the games' own websites. Some publishers may block embedding or restrict access.
- The web search page is a search launcher, not a proxy. A real proxy needs a separately hosted backend, careful privacy/security controls, and compliance with applicable rules.
- EmulatorJS is loaded from its public CDN. Use only ROMs you own or are legally authorized to use. THUNDER does not provide ROMs.
- SoundCloud controls whether a track can be embedded.

Game player update: Play buttons now open games in an in-site iframe overlay. Some publishers block iframe embedding; those games may refuse to load and must be opened in a new tab using the provided link.
