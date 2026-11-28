const games = [
  ["2048","Puzzle","🔢","#253c55","https://play2048.co/"],
  ["Slither.io","Arcade","🐍","#174c46","https://slither.io/"],
  ["Agar.io","Arcade","🟣","#49305d","https://agar.io/"],
  ["Krunker","Action","🎯","#57362c","https://krunker.io/"],
  ["Cookie Clicker","Classic","🍪","#55422b","https://orteil.dashnet.org/cookieclicker/"],
  ["GeoGuessr","Puzzle","🌍","#31504a","https://www.geoguessr.com/"],
  ["Little Alchemy 2","Puzzle","⚗️","#4a3b62","https://littlealchemy2.com/"],
  ["Chess.com","Classic","♟️","#31513c","https://www.chess.com/"],
  ["TETR.IO","Puzzle","🧩","#294b63","https://tetr.io/"],
  ["Shell Shockers","Action","🥚","#55502d","https://shellshock.io/"],
  ["Moto X3M","Sports","🏍️","#573c2b","https://www.coolmathgames.com/0-moto-x3m"],
  ["Basketball Stars","Sports","🏀","#58342d","https://www.crazygames.com/game/basketball-stars"],
  ["Drift Hunters","Sports","🚗","#263e55","https://www.drifted.com/drift-hunters/"],
  ["Run 3","Arcade","🏃","#293e5c","https://www.coolmathgames.com/0-run-3"],
  ["Fireboy & Watergirl","Puzzle","🔥","#5a3a35","https://www.coolmathgames.com/0-fireboy-and-water-girl-in-the-forest-temple"],
  ["Paper.io 2","Arcade","🗺️","#36544a","https://paper-io.com/"],
  ["Townscaper","Classic","🏘️","#39506a","https://oskarstalberg.com/Townscaper/"],
  ["Wordle","Puzzle","🔤","#4c4c31","https://www.nytimes.com/games/wordle/index.html"],
  ["Pac-Man","Classic","👾","#5a4a27","https://www.google.com/search?q=google+pacman"],
  ["Crossy Road","Arcade","🐔","#4b5734","https://poki.com/en/g/crossy-road"],
  ["BitLife","Classic","📱","#39415a","https://bitlife-life-simulator.en.uptodown.com/android"],
  ["Bacon May Die","Action","🥓","#56342f","https://www.crazygames.com/game/bacon-may-die"]
];
const colors={red:["#ff4b55","255,75,85"],purple:["#a66bff","166,107,255"],green:["#32c982","50,201,130"],blue:["#438bff","67,139,255"],orange:["#ff923f","255,146,63"],pink:["#f15eaf","241,94,175"]};
const jokes=["Waking up the pixels...","Asking the loading bar to lock in...","Teaching the server how to game...","Convincing the hamster to power the servers...","Looting the snack cabinet...","Reticulating splines. Whatever that means.","Respawning the good vibes...","Bribing the Wi-Fi with snacks..."];
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
let activeFilter="All", favorites=JSON.parse(localStorage.getItem("thunder-favs")||"[]");
let toastTimer;
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2200)}
function setTheme(name){const c=colors[name]||colors.red;document.documentElement.style.setProperty("--accent",c[0]);document.documentElement.style.setProperty("--accent-rgb",c[1]);localStorage.setItem("thunder-theme",name);$$(".swatch").forEach(b=>b.classList.toggle("selected",b.dataset.color===name))}
function openGame(name,url){
  $("#playingTitle").textContent=name.toUpperCase();
  $("#openGameTab").href=url;
  $("#embedHelp").style.display="none";
  $("#gameFrame").src=url;
  $("#gamePlayer").classList.add("open");
  $("#gamePlayer").setAttribute("aria-hidden","false");
  document.body.style.overflow="hidden";
  clearTimeout(window.thunderEmbedTimer);
  window.thunderEmbedTimer=setTimeout(()=>{$("#embedHelp").style.display="block"},9000);
}
function closeGame(){
  $("#gamePlayer").classList.remove("open");
  $("#gamePlayer").setAttribute("aria-hidden","true");
  $("#gameFrame").src="about:blank";
  $("#embedHelp").style.display="none";
  document.body.style.overflow="";
  clearTimeout(window.thunderEmbedTimer);
}
$("#closeGamePlayer").addEventListener("click",closeGame);
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeGame()});
function renderCards(target,list){const el=$(target);el.innerHTML="";list.forEach(g=>{const [name,cat,emoji,bg,url]=g;const saved=favorites.includes(name);const card=document.createElement("article");card.className="game-card";card.innerHTML=`<div class="game-cover" style="background:linear-gradient(135deg,${bg},#17171e)"><span>${emoji}</span></div><div class="game-info"><h3>${name}</h3><div class="game-meta"><span>${cat}</span><span>THUNDER PICK</span></div><div class="game-actions"><button class="play-btn">Play now ↗</button><button class="fav-btn ${saved?"saved":""}" title="Favorite">${saved?"♥":"♡"}</button></div></div>`;card.querySelector(".play-btn").addEventListener("click",()=>{openGame(name,url)});card.querySelector(".fav-btn").addEventListener("click",()=>{if(favorites.includes(name))favorites=favorites.filter(x=>x!==name);else favorites.push(name);localStorage.setItem("thunder-favs",JSON.stringify(favorites));renderCards("#allGames",filteredGames());renderCards("#featuredGames",games.slice(0,4));renderFavorites();toast(favorites.includes(name)?"Added to favorites":"Removed from favorites")});el.appendChild(card)})}
function filteredGames(){const q=$("#gameSearch").value.toLowerCase();return games.filter(g=>(activeFilter==="All"||g[1]===activeFilter)&&g[0].toLowerCase().includes(q))}
function renderFavorites(){const list=games.filter(g=>favorites.includes(g[0]));renderCards("#favoriteGames",list);$("#emptyFavorites").style.display=list.length?"none":"block"}
function go(page){$$(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+page));$$(".nav").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#crumb").innerHTML=`THUNDER <span>/</span> ${page.toUpperCase()}`;if(page==="favorites")renderFavorites();window.scrollTo({top:0,behavior:"smooth"})}
$$("[data-page]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.page)));
$$("[data-goto]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.goto)));
$$(".brand").forEach(b=>b.addEventListener("click",e=>{e.preventDefault();go("home")}));
$("#gameSearch").addEventListener("input",()=>renderCards("#allGames",filteredGames()));
$("#filters").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;activeFilter=b.dataset.filter;$$(".filter").forEach(x=>x.classList.toggle("active",x===b));renderCards("#allGames",filteredGames())});
$$(".swatch").forEach(b=>b.addEventListener("click",()=>setTheme(b.dataset.color)));
$("#quickTheme").addEventListener("click",()=>{const keys=Object.keys(colors),cur=localStorage.getItem("thunder-theme")||"red";setTheme(keys[(keys.indexOf(cur)+1)%keys.length]);toast("Fresh color. Fresh energy.")});
$("#reducedMotion").addEventListener("change",e=>{document.body.classList.toggle("reduce-motion",e.target.checked);localStorage.setItem("thunder-reduced",e.target.checked?"1":"0")});
$("#resetSettings").addEventListener("click",()=>{setTheme("red");$("#reducedMotion").checked=false;document.body.classList.remove("reduce-motion");localStorage.removeItem("thunder-reduced");toast("Settings reset.")});
$("#loadSoundcloud").addEventListener("click",()=>{const url=$("#soundcloudUrl").value.trim();if(!/^https?:\/\/(www\.)?soundcloud\.com\//i.test(url)){toast("Paste a valid SoundCloud URL first.");return}const src="https://w.soundcloud.com/player/?url="+encodeURIComponent(url)+"&color=%23ff4b55&auto_play=false&hide_related=false&show_comments=true&show_user=true&show_reposts=false&visual=true";$("#soundcloudFrame").src=src;$("#soundcloudFrame").style.display="block";$("#scPlaceholder").style.display="none"});
$("#webSearchForm").addEventListener("submit",e=>{e.preventDefault();const q=$("#webQuery").value.trim();if(!q)return;const engine=document.querySelector('input[name="engine"]:checked').value;const urls={bing:"https://www.bing.com/search?q=",google:"https://www.google.com/search?q=",duckduckgo:"https://duckduckgo.com/?q="};window.open(urls[engine]+encodeURIComponent(q),"_blank","noopener,noreferrer")});
let romUrl=null;
$("#romFile").addEventListener("change",e=>{const file=e.target.files[0];if(!file)return;if(romUrl)URL.revokeObjectURL(romUrl);romUrl=URL.createObjectURL(file);$("#romName").textContent=file.name;$("#emulator").innerHTML='<div class="emu-placeholder"><div class="emu-symbol">ϟ</div><h3>Loading your game...</h3><p>One sec. The pixels are stretching.</p></div>';const core=$("#emuCore").value;window.EJS_player="#emulator";window.EJS_core=core;window.EJS_gameUrl=romUrl;window.EJS_pathtodata="https://cdn.emulatorjs.org/stable/data/";const script=document.createElement("script");script.src="https://cdn.emulatorjs.org/stable/data/loader.js";script.onload=()=>toast("Emulator loaded.");script.onerror=()=>{toast("Emulator couldn't load. Try another compatible file.");$("#emulator").innerHTML='<div class="emu-placeholder"><h3>Could not load that game.</h3><p>Check the file type and try again.</p></div>'};document.body.appendChild(script)});
function updateClock(){const d=new Date();$("#clock").textContent=d.toLocaleTimeString([], {hour:"2-digit",minute:"2-digit"})}
setInterval(updateClock,30000);updateClock();
setTheme(localStorage.getItem("thunder-theme")||"green");
if(localStorage.getItem("thunder-reduced")==="1"){$("#reducedMotion").checked=true;document.body.classList.add("reduce-motion")}
renderCards("#featuredGames",games.slice(0,4));renderCards("#allGames",games);renderFavorites();
$("#bootText").textContent=jokes[Math.floor(Math.random()*jokes.length)];
window.addEventListener("load",()=>setTimeout(()=>$("#boot").classList.add("done"),950));
