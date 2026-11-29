const games = [
  {name:"Cookie Clicker",category:"Idle",icon:"🍪",url:"https://orteil.dashnet.org/cookieclicker/"},
  {name:"2048",category:"Puzzle",icon:"🔢",url:"https://play2048.co/"},
  {name:"Paper.io 2",category:"Arcade",icon:"🖍️",url:"https://paper-io.com/"},
  {name:"Tetris",category:"Puzzle",icon:"🧩",url:"https://tetris.com/play-tetris"},
  {name:"slither.io",category:"Arcade",icon:"🐍",url:"https://slither.io/"},
  {name:"Agar.io",category:"Arcade",icon:"🔵",url:"https://agar.io/"},
  {name:"Lichess",category:"Board",icon:"♟️",url:"https://lichess.org/"},
  {name:"Krunker",category:"Action",icon:"🎯",url:"https://krunker.io/"},
  {name:"GeoGuessr",category:"Trivia",icon:"🌍",url:"https://www.geoguessr.com/"},
  {name:"Wordle",category:"Puzzle",icon:"🔤",url:"https://www.nytimes.com/games/wordle/index.html"},
  {name:"Chess.com",category:"Board",icon:"♞",url:"https://www.chess.com/play"},
  {name:"Drift Hunters",category:"Racing",icon:"🏎️",url:"https://www.drifthunters.com/"},
  {name:"Run 3",category:"Platformer",icon:"🏃",url:"https://run3.io/"},
  {name:"Subway Surfers",category:"Runner",icon:"🚇",url:"https://poki.com/en/g/subway-surfers"},
  {name:"Moto X3M",category:"Racing",icon:"🏍️",url:"https://www.coolmathgames.com/0-moto-x3m"},
  {name:"Slope",category:"Arcade",icon:"🔴",url:"https://slope-game.github.io/"},
  {name:"Geometry Dash",category:"Platformer",icon:"🟩",url:"https://geometrydash.io/"},
  {name:"Happy Wheels",category:"Physics",icon:"🚲",url:"https://www.totaljerkface.com/happy_wheels.tjf"},
  {name:"Fireboy and Watergirl",category:"Puzzle",icon:"🔥",url:"https://www.coolmathgames.com/0-fireboy-and-water-girl-in-the-forest-temple"},
  {name:"Vex 7",category:"Platformer",icon:"🥷",url:"https://www.coolmathgames.com/0-vex-7"},
  {name:"Basketball Stars",category:"Sports",icon:"🏀",url:"https://www.basketball-stars.com/"},
  {name:"Friday Night Funkin'",category:"Rhythm",icon:"🎤",url:"https://www.newgrounds.com/portal/view/770371"},
  {name:"Retro Bowl",category:"Sports",icon:"🏈",url:"https://retrobowl.me/"},
  {name:"Getaway Shootout",category:"Action",icon:"💨",url:"https://www.coolmathgames.com/0-getaway-shootout"},
  {name:"Chess",category:"Board",icon:"♟",url:"https://www.chess.org/"},
  {name:"Little Alchemy 2",category:"Puzzle",icon:"⚗️",url:"https://littlealchemy2.com/"},
  {name:"Townscaper",category:"Creative",icon:"🏘️",url:"https://oskarstalberg.com/Townscaper/"},
  {name:"Doodle Jump",category:"Arcade",icon:"🪂",url:"https://www.coolmathgames.com/0-doodle-jump"},
  {name:"World's Hardest Game",category:"Challenge",icon:"🟥",url:"https://www.coolmathgames.com/0-worlds-hardest-game"}
];

const $ = s => document.querySelector(s);
const favorites = new Set(JSON.parse(localStorage.getItem("thunderFavorites") || "[]"));
let currentGame = null;
const themes = ["Default","Halloween","Christmas","New Year's","St. Patrick's Day","Valentine's Day","Easter","Fourth of July","Thanksgiving","Memorial Day","Labor Day","Veterans Day","Earth Day","April Fools'","Summer","Winter"];
const themeColors = {"Default":"#5b9cff","Halloween":"#ff8a3d","Christmas":"#43c98b","New Year's":"#b99aff","St. Patrick's Day":"#48cf83","Valentine's Day":"#ff6d9c","Easter":"#c69bff","Fourth of July":"#6c9fff","Thanksgiving":"#d69a4d","Memorial Day":"#6c9fff","Labor Day":"#e6a65b","Veterans Day":"#8da4b7","Earth Day":"#4acb9b","April Fools'":"#f2c94c","Summer":"#f4b84d","Winter":"#9bd9ff"};
function saveFavorites(){localStorage.setItem("thunderFavorites",JSON.stringify([...favorites]));}
function gameCard(g){const saved=favorites.has(g.name);return `<article class="game-card"><div class="game-icon">${g.icon}</div><div class="game-info"><h3>${g.name}</h3><p>${g.category}</p></div><button class="star-btn ${saved?"saved":""}" data-fav="${g.name}" title="Favorite">${saved?"★":"☆"}</button><button class="play-btn" data-play="${g.name}">Play</button></article>`;}
function renderGames(){const q=($("#gameSearch")?.value||"").toLowerCase();const filtered=games.filter(g=>(g.name+" "+g.category).toLowerCase().includes(q));$("#gamesGrid").innerHTML=filtered.map(gameCard).join("");$("#gameCount").textContent=`${filtered.length} GAMES`;$("#featuredGrid").innerHTML=games.slice(0,6).map(gameCard).join("");const fav=games.filter(g=>favorites.has(g.name));$("#favoritesGrid").innerHTML=fav.map(gameCard).join("");$("#favoritesEmpty").classList.toggle("hidden",fav.length>0);}
function showPage(page){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));const target=$("#page-"+page);if(target)target.classList.add("active");document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#addressText").textContent="thunder://"+page;window.scrollTo(0,0);}
function playGame(name){const g=games.find(x=>x.name===name);if(!g)return;currentGame=g;$("#playingTitle").textContent=g.name;$("#gameFrame").src=g.url;$("#openExternal").onclick=()=>window.open(g.url,"_blank","noopener");$("#playerFavorite").textContent=favorites.has(g.name)?"★":"☆";$("#playerFavorite").classList.toggle("saved",favorites.has(g.name));showPage("player");}
function toggleFavorite(name){favorites.has(name)?favorites.delete(name):favorites.add(name);saveFavorites();renderGames();if(currentGame?.name===name){$("#playerFavorite").textContent=favorites.has(name)?"★":"☆";$("#playerFavorite").classList.toggle("saved",favorites.has(name));}}
document.addEventListener("click",e=>{const page=e.target.closest("[data-page]");if(page){e.preventDefault();showPage(page.dataset.page);}const play=e.target.closest("[data-play]");if(play)playGame(play.dataset.play);const fav=e.target.closest("[data-fav]");if(fav)toggleFavorite(fav.dataset.fav);});
$("#gameSearch").addEventListener("input",renderGames);
$("#backToGames").addEventListener("click",()=>showPage("games"));
$("#playerFavorite").addEventListener("click",()=>currentGame&&toggleFavorite(currentGame.name));
$("#loadSoundcloud").addEventListener("click",()=>{const raw=$("#soundcloudUrl").value.trim();if(!/^https?:\/\/(www\.)?soundcloud\.com\//i.test(raw)){alert("Paste a valid SoundCloud track or playlist URL.");return;}const src="https://w.soundcloud.com/player/?url="+encodeURIComponent(raw)+"&color=%235b9cff&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&visual=true";$("#soundcloudPlayer").innerHTML=`<iframe title="SoundCloud player" scrolling="no" allow="autoplay" src="${src}"></iframe>`;});
function holidayTheme(){const d=new Date(),m=d.getMonth()+1,day=d.getDate();if(m===10&&day>=15)return"Halloween";if(m===12)return"Christmas";if(m===1&&day<=2)return"New Year's";if(m===3&&day>=10&&day<=18)return"St. Patrick's Day";if(m===2&&day>=10&&day<=15)return"Valentine's Day";if(m===7&&day<=5)return"Fourth of July";if(m===11&&day>=20&&day<=30)return"Thanksgiving";if(m===4&&day>=18&&day<=24)return"Earth Day";if(m>=6&&m<=8)return"Summer";if(m===12||m<=2)return"Winter";return"Default";}
function applyTheme(name){document.documentElement.style.setProperty("--accent",themeColors[name]||themeColors.Default);document.documentElement.style.setProperty("--accent2",themeColors[name]||themeColors.Default);localStorage.setItem("thunderTheme",name);document.querySelectorAll(".theme-choice").forEach(b=>b.classList.toggle("active",b.dataset.theme===name));}
function buildThemes(){const saved=localStorage.getItem("thunderTheme")||"Default";$("#themeList").innerHTML=themes.map(t=>`<button class="theme-choice ${t===saved?"active":""}" data-theme="${t}">${t}</button>`).join("");$("#autoTheme").checked=localStorage.getItem("thunderAutoTheme")!=="false";applyTheme($("#autoTheme").checked?holidayTheme():saved);}
$("#themeButton").addEventListener("click",()=>$("#themeModal").classList.remove("hidden"));
$("#closeTheme").addEventListener("click",()=>$("#themeModal").classList.add("hidden"));
$("#themeModal").addEventListener("click",e=>{if(e.target.id==="themeModal")$("#themeModal").classList.add("hidden");});
$("#themeList").addEventListener("click",e=>{const b=e.target.closest("[data-theme]");if(!b)return;$("#autoTheme").checked=false;localStorage.setItem("thunderAutoTheme","false");applyTheme(b.dataset.theme);});
$("#autoTheme").addEventListener("change",()=>{localStorage.setItem("thunderAutoTheme",String($("#autoTheme").checked));applyTheme($("#autoTheme").checked?holidayTheme():(localStorage.getItem("thunderTheme")||"Default"));});
$("#clockLabel").textContent=new Date().toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"}).toUpperCase();
renderGames();buildThemes();
