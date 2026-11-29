const games = [
  {id:"cookie-clicker",name:"Cookie Clicker",category:"Casual",icon:"🍪",description:"Build a cookie empire one click at a time.",url:"https://orteil.dashnet.org/cookieclicker/"},
  {id:"2048",name:"2048",category:"Casual",icon:"🔢",description:"Combine matching tiles to reach 2048.",url:"https://play2048.co/"},
  {id:"paper-io",name:"Paper.io 2",category:"Arcade",icon:"🟦",description:"Claim territory and avoid other players.",url:"https://paper-io.com/"},
  {id:"tetris",name:"Tetris",category:"Arcade",icon:"🧱",description:"Clear lines by fitting falling blocks.",url:"https://tetris.com/play-tetris"},
  {id:"slither",name:"slither.io",category:"Arcade",icon:"🐍",description:"Grow your snake and avoid collisions.",url:"https://slither.io/"},
  {id:"agar",name:"Agar.io",category:"Arcade",icon:"🔵",description:"Grow by collecting smaller cells.",url:"https://agar.io/"},
  {id:"chess",name:"Lichess",category:"Strategy",icon:"♟️",description:"Play chess online or practice tactics.",url:"https://lichess.org/"},
  {id:"krunker",name:"Krunker",category:"Sports",icon:"🎯",description:"Fast-paced browser FPS.",url:"https://krunker.io/"},
  {id:"geoguessr",name:"GeoGuessr",category:"Strategy",icon:"🌍",description:"Guess where in the world you are.",url:"https://www.geoguessr.com/"},
  {id:"wordle",name:"Wordle",category:"Casual",icon:"🟩",description:"Solve the daily five-letter word.",url:"https://www.nytimes.com/games/wordle/index.html"},
  {id:"chesskid",name:"Chess.com",category:"Strategy",icon:"♞",description:"Play and learn chess online.",url:"https://www.chess.com/play"},
  {id:"drift",name:"Drift Hunters",category:"Sports",icon:"🏎️",description:"Drift cars on browser tracks.",url:"https://www.drifthunters.com/"}
];
const shortcuts=[["YouTube","https://www.youtube.com/","▶"],["Google","https://www.google.com/","G"],["Wikipedia","https://www.wikipedia.org/","W"],["SoundCloud","https://soundcloud.com/","♫"],["Twitch","https://www.twitch.tv/","▣"],["Reddit","https://www.reddit.com/","r"],["GitHub","https://github.com/","⌘"],["Coolmath Games","https://www.coolmathgames.com/","∑"]];
const $=s=>document.querySelector(s);
const favorites=new Set(JSON.parse(localStorage.getItem("thunder-favorites")||"[]"));
function saveFavorites(){localStorage.setItem("thunder-favorites",JSON.stringify([...favorites]));}
function navigate(page){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("active",b.dataset.page===page));window.scrollTo(0,0);}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
function gameCard(g){return `<article class="game-card"><div class="game-top"><div class="game-icon">${g.icon}</div><button class="favorite-button ${favorites.has(g.id)?"saved":""}" data-fav="${g.id}" aria-label="Toggle favorite">${favorites.has(g.id)?"★":"☆"}</button></div><h3>${g.name}</h3><p>${g.description}</p><div class="game-meta"><span class="tag">${g.category}</span><button class="play-button" data-play="${g.id}">Open game ↗</button></div></article>`;}
function renderGames(){const q=($("#game-search")?.value||"").toLowerCase(),cat=$("#game-category")?.value||"all";const list=games.filter(g=>(g.name+" "+g.description).toLowerCase().includes(q)&&(cat==="all"||g.category===cat));$("#games-grid").innerHTML=list.map(gameCard).join("")||'<div class="no-results">No games found.</div>';$("#game-count").textContent=`${list.length} games`;$("#home-games").innerHTML=games.slice(0,3).map(gameCard).join("");const fav=games.filter(g=>favorites.has(g.id));$("#favorites-grid").innerHTML=fav.map(gameCard).join("");$("#favorites-empty").hidden=fav.length>0;}
function openGame(id){const g=games.find(x=>x.id===id);if(!g)return;$("#modal-title").textContent=g.name;$("#modal-subtitle").textContent="If embedding is blocked, open the game in a new tab.";$("#game-frame").src=g.url;$("#open-external").onclick=()=>window.open(g.url,"_blank","noopener");$("#game-modal").hidden=false;}
document.addEventListener("click",e=>{const fav=e.target.closest("[data-fav]");if(fav){const id=fav.dataset.fav;favorites.has(id)?favorites.delete(id):favorites.add(id);saveFavorites();renderGames();return;}const play=e.target.closest("[data-play]");if(play)openGame(play.dataset.play);});
$("#close-modal").addEventListener("click",()=>{$("#game-modal").hidden=true;$("#game-frame").src="about:blank";});
$("#game-modal").addEventListener("click",e=>{if(e.target.id==="game-modal")$("#close-modal").click();});
$("#game-search").addEventListener("input",renderGames);$("#game-category").addEventListener("change",renderGames);
$("#home-search").addEventListener("input",e=>{if(e.target.value){navigate("games");$("#game-search").value=e.target.value;renderGames();}});
$("#address-form").addEventListener("submit",e=>{e.preventDefault();openAddress($("#address-input").value);});
function openAddress(value){let v=value.trim();if(!v)return;if(!/^[a-zA-Z][a-zA-Z\d+.-]*:/.test(v)){if(v.includes(".")&&!v.includes(" "))v="https://"+v;else v="https://www.google.com/search?q="+encodeURIComponent(v);}window.open(v,"_blank","noopener");}
$("#custom-url-form").addEventListener("submit",e=>{e.preventDefault();openAddress($("#custom-url").value);});
$("#web-grid").innerHTML=shortcuts.map(([name,url,icon])=>`<a class="web-link" href="${url}" target="_blank" rel="noopener"><span>${icon}</span>${name} ↗</a>`).join("");
$("#soundcloud-form").addEventListener("submit",e=>{e.preventDefault();const url=$("#soundcloud-url").value.trim();if(!url)return;const player=$("#soundcloud-player");if(!/^https?:\/\/(www\.)?soundcloud\.com\//i.test(url)){player.textContent="Please enter a valid SoundCloud URL.";return;}player.innerHTML=`<iframe title="SoundCloud player" allow="autoplay" src="https://w.soundcloud.com/player/?url=${encodeURIComponent(url)}&color=%23ff5500&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&visual=true"></iframe>`;});
/* Holiday date helpers: dates are calculated in the visitor's local calendar year. */
function nthWeekday(year,month,weekday,n){const d=new Date(year,month,1);return 1+((weekday-d.getDay()+7)%7)+(n-1)*7;}
function lastWeekday(year,month,weekday){const d=new Date(year,month+1,0);return d.getDate()-((d.getDay()-weekday+7)%7);}
function easterDate(y){const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),month=Math.floor((h+l-7*m+114)/31),day=((h+l-7*m+114)%31)+1;return new Date(y,month-1,day);}
function sameMD(d,m,day){return d.getMonth()===m-1&&d.getDate()===day;}
function automaticTheme(now=new Date()){
 const y=now.getFullYear(),m=now.getMonth()+1,d=now.getDate();
 const date=(month,day)=>sameMD(now,month,day);
 if(date(1,1)||date(12,31))return"newyear";
 if(date(2,14))return"valentines";
 if(date(3,17))return"stpatricks";
 if(date(4,1))return"aprilfools";
 if(date(4,22))return"earth";
 const easter=easterDate(y);if(Math.abs(now-easter)<86400000)return"easter";
 if(date(5,lastWeekday(y,4,1)))return"memorial";
 if(date(7,4))return"july4";
 if(date(9,nthWeekday(y,8,1,1)))return"labor";
 if(date(10,31))return"halloween";
 if(date(11,11))return"veterans";
 if(date(11,nthWeekday(y,10,4,4)))return"thanksgiving";
 if(date(12,25))return"christmas";
 if(m>=6&&m<=8)return"summer";
 if(m===12||m<=2)return"winter";
 return"default";
}
const descriptions={default:"THUNDER's dark graphite and electric-blue theme.",halloween:"Black, burnt orange and purple with spooky seasonal accents.",christmas:"Evergreen, red and gold with winter details.",newyear:"Midnight blue, silver and gold.",stpatricks:"Deep green and gold.",valentines:"Burgundy, pink and red.",easter:"Soft violet and spring teal.",july4:"Midnight blue with red, white and blue accents.",thanksgiving:"Warm amber, brown and autumn tones.",memorial:"Navy, red and muted blue.",labor:"Graphite with warm amber accents.",veterans:"Navy, red and muted blue.",earth:"Forest green and ocean blue.",aprilfools:"Playful violet and teal.",summer:"Warm golden and turquoise.",winter:"Icy blue and deep navy."};
function setTheme(theme){document.body.dataset.theme=theme;$("#theme-description").textContent=descriptions[theme]||descriptions.default;localStorage.setItem("thunder-theme",theme);}
function applyTheme(){const saved=localStorage.getItem("thunder-theme")||"auto";const theme=saved==="auto"?automaticTheme():saved;document.body.dataset.theme=theme;$("#theme-select").value=saved;$("#theme-description").textContent=descriptions[theme]||descriptions.default;}
$("#theme-button").addEventListener("click",()=>$("#theme-panel").hidden=false);$("#close-themes").addEventListener("click",()=>$("#theme-panel").hidden=true);$("#theme-panel").addEventListener("click",e=>{if(e.target.id==="theme-panel")$("#theme-panel").hidden=true;});
$("#theme-select").addEventListener("change",e=>{const mode=e.target.value;localStorage.setItem("thunder-theme",mode);const theme=mode==="auto"?automaticTheme():mode;document.body.dataset.theme=theme;$("#theme-description").textContent=descriptions[theme]||descriptions.default;});
renderGames();applyTheme();
