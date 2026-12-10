const $ = id => document.getElementById(id);
const MIN_YEAR = 1998, MAX_YEAR = 2026, ITEM_H = 44;
let year = "2004", currentUrl = "", historyStack = [], historyIndex = -1;
let pendingYear = "2004", travelTimer = null, travelFinishTimer = null, isTraveling = false;
let topZ = 20, audioCtx = null, soundOn = true;
const memeCache = {}, musicCache = {}, resolveCache = {};
const savedEmbeds = JSON.parse(localStorage.getItem("nt_embeds") || "{}");

function nearestEra(y) { return ERA_ANCHORS.reduce((b, n) => Math.abs(n - y) < Math.abs(b - y) ? n : b, ERA_ANCHORS[0]); }
function getEmbedUrl(p) { return savedEmbeds[p] || DEFAULT_EMBEDS[p]; }

/* --- OS Sound Effects --- */
function ensureAudio() {
  if (!soundOn) return null;
  if (!audioCtx) { const Ctx = window.AudioContext || window.webkitAudioContext; if (Ctx) audioCtx = new Ctx(); }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}
function tone(freq, dur, type = "sine", vol = 0.05, delay = 0) {
  try {
    const ctx = ensureAudio(); if (!ctx) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, ctx.currentTime + delay);
    g.gain.setValueAtTime(0.0001, ctx.currentTime + delay);
    g.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + delay + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + delay + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(ctx.currentTime + delay); o.stop(ctx.currentTime + delay + dur + 0.02);
  } catch {}
}
function playDialUp() {
  try {
    const ctx = ensureAudio(); if (!ctx) return;
    [697,770,852,941,1209,1336].forEach((f,i)=>tone(f,0.07,"sine",0.045,i*0.08));
    tone(2100,0.4,"sine",0.04,0.52); tone(1400,0.3,"square",0.018,0.94);
    const buf=ctx.createBuffer(1,ctx.sampleRate*0.5,ctx.sampleRate),d=buf.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*0.1;
    const src=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();
    f.type="bandpass";f.frequency.value=1650;g.gain.setValueAtTime(0.05,ctx.currentTime+1.3);g.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+1.8);
    src.buffer=buf;src.connect(f);f.connect(g);g.connect(ctx.destination);src.start(ctx.currentTime+1.3);
  } catch {}
}
function playOsChime(era) {
  if (era === "1998") [261,329,392,493].forEach((f,i)=>tone(f,0.25,"triangle",0.045,i*0.09));
  else if (era === "2004") [622,466,415,622].forEach((f,i)=>tone(f,0.22,"sine",0.045,i*0.12));
  else if (era === "2009") [493,659,740,987].forEach((f,i)=>tone(f,0.24,"sine",0.04,i*0.1));
  else [523,784].forEach((f,i)=>tone(f,0.2,"sine",0.04,i*0.09));
}
function playClick() { const era = String(nearestEra(Number(year))); tone(era <= "2004" ? 920 : 680, 0.025, era <= "2004" ? "square" : "sine", 0.022); }
function playErrorTone() { tone(240,0.14,"triangle",0.05,0); tone(190,0.2,"triangle",0.05,0.12); }

/* --- Real Era Music Player (iTunes Viral Previews + Spotify/YouTube Embed) --- */
const realAudio = $("realAudio");
let curSongs = [], trackIdx = 0, eqTimer = null, synthTimer = null, musicPlaying = false;

function initEq() { const eq = $("musicEq"); eq.innerHTML = ""; for (let i = 0; i < 10; i++) { const b = document.createElement("div"); b.className = "eq-bar"; eq.appendChild(b); } }
function renderPlaylist() {
  const pl = $("musicPlaylist"); pl.innerHTML = "";
  curSongs.forEach((s, i) => {
    const b = document.createElement("button");
    b.className = "m-track" + (i === trackIdx ? " active" : "");
    b.innerHTML = `<span>${esc(s.title)} — <small>${esc(s.artist)}</small></span><span>${i === trackIdx && musicPlaying ? "▶" : "♪"}</span>`;
    b.onclick = () => { trackIdx = i; $("musicEmbedFrame").classList.remove("show"); playSelectedSong(); };
    pl.appendChild(b);
  });
}
function stopMusic() {
  musicPlaying = false; realAudio.pause(); clearInterval(eqTimer); clearInterval(synthTimer);
  $("mPlay").textContent = "▶ Play";
  document.querySelectorAll(".eq-bar").forEach(b => b.style.height = "6px");
  renderPlaylist();
}
function startEqVisuals() {
  clearInterval(eqTimer);
  eqTimer = setInterval(() => {
    if (!musicPlaying) return;
    document.querySelectorAll(".eq-bar").forEach(b => b.style.height = (6 + Math.random() * 28) + "px");
    if (!realAudio.paused && realAudio.duration) {
      const s = Math.floor(realAudio.currentTime);
      $("musicTime").textContent = `00:${String(s).padStart(2, "0")}`;
    }
  }, 160);
}
async function playSelectedSong() {
  if (!soundOn) return;
  const s = curSongs[trackIdx]; if (!s) return;
  $("musicNowTitle").textContent = s.title; $("musicNowArtist").textContent = "Loading audio...";
  clearInterval(synthTimer); realAudio.pause();
  musicPlaying = true; $("mPlay").textContent = "⏸ Pause"; renderPlaylist();

  let info = musicCache[s.q];
  if (!info) {
    try {
      const r = await fetch(`/api/music?q=${encodeURIComponent(s.q)}`);
      if (r.ok) { info = await r.json(); musicCache[s.q] = info; }
    } catch {}
  }

  if (info?.previewUrl && musicPlaying) {
    $("musicNowTitle").textContent = info.title || s.title;
    $("musicNowArtist").textContent = info.artist || s.artist;
    if (info.artwork) { $("musicArt").src = info.artwork; $("musicArt").classList.add("show"); }
    realAudio.src = info.previewUrl;
    try { await realAudio.play(); startEqVisuals(); return; } catch {}
  }

  // Fallback synth if offline/blocked
  $("musicNowArtist").textContent = s.artist + " (Synth)"; $("musicArt").classList.remove("show");
  ensureAudio(); let step = 0; const notes = [261,329,392,523,440,392,329,293];
  startEqVisuals();
  synthTimer = setInterval(() => {
    if (!musicPlaying || !soundOn) { stopMusic(); return; }
    tone(notes[step % notes.length], 0.18, "triangle", 0.032);
    $("musicTime").textContent = `00:${String(Math.floor(step * 0.22) % 60).padStart(2, "0")}`;
    step++;
  }, 220);
}
realAudio.onended = () => { trackIdx = (trackIdx + 1) % curSongs.length; playSelectedSong(); };
$("mPlay").onclick = () => musicPlaying ? stopMusic() : playSelectedSong();
$("mNext").onclick = () => { trackIdx = (trackIdx + 1) % curSongs.length; musicPlaying ? playSelectedSong() : renderPlaylist(); };
$("mPrev").onclick = () => { trackIdx = (trackIdx - 1 + curSongs.length) % curSongs.length; musicPlaying ? playSelectedSong() : renderPlaylist(); };
$("musicLinkBtn").onclick = () => {
  const v = $("musicLinkIn").value.trim(); if (!v) return;
  let embed = "";
  const sp = v.match(/open\.spotify\.com\/(track|playlist|album|artist)\/([a-zA-Z0-9]+)/);
  const yt = v.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/))([^?&#/]+)/);
  if (sp) embed = `https://open.spotify.com/embed/${sp[1]}/${sp[2]}`;
  else if (yt) embed = `https://www.youtube.com/embed/${yt[1]}`;
  if (embed) { stopMusic(); $("musicEmbedFrame").src = embed; $("musicEmbedFrame").classList.add("show"); }
};

/* --- Window Manager --- */
function focusWin(id) { const el = $(id); if (!el) return; el.classList.add("open"); el.classList.remove("minimized"); el.style.zIndex = ++topZ; renderTaskbar(); }
function renderTaskbar() {
  const e = ERAS[String(nearestEra(Number(year)))], box = $("taskApps"); box.innerHTML = "";
  const titles = { browser: "🌐 " + e.browser, chat: "💬 " + e.chatApp, music: "🎵 " + e.musicApp, memes: "📁 Memes", arcade: "🕹️ Games", almanac: "💻 " + e.sysLabel };
  document.querySelectorAll(".app-window.open").forEach(w => {
    const b = document.createElement("button");
    b.className = "task-pill" + (w.classList.contains("minimized") ? "" : " active");
    b.textContent = titles[w.id.replace("win-", "")] || w.id;
    b.onclick = () => { playClick(); w.classList.contains("minimized") ? focusWin(w.id) : (Number(w.style.zIndex) < topZ ? focusWin(w.id) : (w.classList.add("minimized"), renderTaskbar())); };
    box.appendChild(b);
  });
}
document.querySelectorAll(".app-window").forEach(w => w.addEventListener("pointerdown", () => w.style.zIndex = ++topZ));
document.querySelectorAll("[data-drag]").forEach(bar => bar.addEventListener("pointerdown", e => {
  if (e.target.closest("button") || window.innerWidth <= 700) return;
  const win = $(bar.dataset.drag); if (win.classList.contains("maximized")) return;
  focusWin(win.id); const sx = e.clientX - win.offsetLeft, sy = e.clientY - win.offsetTop;
  const move = ev => { win.style.left = Math.max(0, Math.min(window.innerWidth - 120, ev.clientX - sx)) + "px"; win.style.top = Math.max(0, Math.min(window.innerHeight - 90, ev.clientY - sy)) + "px"; };
  const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); };
  window.addEventListener("pointermove", move); window.addEventListener("pointerup", up);
}));
document.querySelectorAll("[data-close]").forEach(b => b.onclick = () => { playClick(); $(b.dataset.close).classList.remove("open"); if (b.dataset.close === "win-music") stopMusic(); renderTaskbar(); });
document.querySelectorAll("[data-min]").forEach(b => b.onclick = () => { playClick(); $(b.dataset.min).classList.add("minimized"); renderTaskbar(); });
document.querySelectorAll("[data-max]").forEach(b => b.onclick = () => { playClick(); $(b.dataset.max).classList.toggle("maximized"); focusWin(b.dataset.max); });

/* --- Real Meme Images --- */
async function loadRealMemes(e, targetYear) {
  $("memeTitle").textContent = Number(targetYear) <= 2004 ? "C:\\Desktop\\Memes" : "Memes";
  $("memeBody").innerHTML = `<div class="card-grid">${e.memes.map((m, idx) => `
    <article class="meme-card"><div class="meme-fallback" id="mimg-${idx}">${m.art}</div><h4>${esc(m.name)} (${esc(m.year)})</h4><p>${esc(m.desc)}</p><a class="src" href="${esc(m.src)}" target="_blank" rel="noopener noreferrer">Source ↗</a></article>`).join("")}</div>`;
  for (let i = 0; i < e.memes.length; i++) {
    const m = e.memes[i]; if (!m.wiki) continue;
    try {
      let data = memeCache[m.wiki];
      if (!data) { const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(m.wiki)}`); if (r.ok) { data = await r.json(); memeCache[m.wiki] = data; } }
      if (year !== targetYear || !data?.thumbnail?.source) continue;
      const box = $("mimg-" + i);
      if (box) { const img = document.createElement("img"); img.className = "meme-img"; img.src = data.thumbnail.source; img.alt = m.name; img.loading = "lazy"; box.replaceWith(img); }
    } catch {}
  }
}

/* --- Era Switching --- */
function setEra(y) {
  year = String(y); const anchor = String(nearestEra(Number(year))), e = ERAS[anchor];
  $("desktop").dataset.era = anchor; document.body.dataset.style = e.style; $("flyoutOs").textContent = e.os;
  $("icoBrowserLabel").textContent = e.browser.split(" ")[0] === "Internet" ? "Internet Explorer" : e.browser.split(" ")[0];
  $("icoChatLabel").textContent = e.chatApp.split(" ")[0]; $("icoSysLabel").textContent = e.sysLabel;
  $("icoMusicLabel").textContent = e.musicApp; $("icoMusicGlyph").textContent = e.musicGlyph;
  $("smBrowser").textContent = e.browser; $("smChat").textContent = e.chatApp; $("smMusic").textContent = e.musicApp;
  $("musicTitle").textContent = e.musicApp; $("musicWrap").dataset.skin = e.musicSkin; $("musicEraNote").textContent = e.musicNote;
  stopMusic(); curSongs = e.songs || []; trackIdx = 0; $("musicArt").classList.remove("show");
  $("musicNowTitle").textContent = curSongs[0]?.title || "Pick a track"; $("musicNowArtist").textContent = curSongs[0]?.artist || "";
  renderPlaylist();

  $("startText").textContent = (anchor >= 2009) ? "" : "Start";
  $("browserTitle").textContent = e.browser; $("status").textContent = e.status; $("statusYear").textContent = year;
  $("addrLabel").textContent = anchor === "1998" ? "Location:" : "Address"; $("go").textContent = anchor === "1998" ? "Go" : "→";
  const bm = $("bookmarksBar"); bm.innerHTML = "";
  e.sites.forEach(s => { const b = document.createElement("button"); b.textContent = "🔖 " + s.name; b.onclick = () => { playClick(); openInput(s.url); }; bm.appendChild(b); });
  showHome();
  $("chatTitle").textContent = e.chatApp; $("chatStatus").textContent = "● " + e.botName;
  $("chatLog").innerHTML = `<div class="msg bot"><span class="who">${e.botName}</span>hey!</div>`;
  const cq = $("chatQuick"); cq.innerHTML = "";
  e.slang.forEach(item => { const b = document.createElement("button"); b.type = "button"; b.textContent = item.label; b.onclick = () => sendChat(item.label, item); cq.appendChild(b); });
  loadRealMemes(e, year);
  $("almanacTitle").textContent = e.sysLabel + " — Properties";
  $("almanacBody").innerHTML = `<div class="stat-row"><div class="stat-box"><small>OS</small><strong>${e.os}</strong></div><div class="stat-box"><small>Connection</small><strong>${e.stats.speed}</strong></div><div class="stat-box"><small>Internet Users</small><strong>${e.stats.users}</strong></div><div class="stat-box"><small>Milestone</small><strong>${e.stats.milestone}</strong></div></div><p style="font-size:12px;margin:0 0 8px"><b>Sources:</b></p><ul class="source-list"><li><a href="https://web.archive.org/" target="_blank" rel="noopener noreferrer">Internet Archive</a> · <a href="https://itunes.apple.com/" target="_blank" rel="noopener noreferrer">iTunes Music API</a></li><li><a href="https://en.wikipedia.org/" target="_blank" rel="noopener noreferrer">Wikipedia API</a> · <a href="https://knowyourmeme.com/" target="_blank" rel="noopener noreferrer">Know Your Meme</a></li><li><a href="https://www.webdesignmuseum.org/" target="_blank" rel="noopener noreferrer">Web Design Museum</a> · <a href="https://github.com/swiftbotlabs/dial-up-time-machine" target="_blank" rel="noopener noreferrer">Dial-Up Time Machine</a></li><li><a href="https://poidh.xyz/base/bounty/1585" target="_blank" rel="noopener noreferrer"><b>POIDH Bounty #1585 ↗</b></a></li></ul>`;
  tick(); renderTaskbar();
}

/* --- Browser & Real Social Embeds --- */
function wireWelcomeSearch() {
  const spGo = $("welcome").querySelector("#spGo"), spQ = $("welcome").querySelector("#spQ");
  if (spGo && spQ) { spGo.onclick = () => { if (spQ.value.trim()) runRealSearch(spQ.value.trim()); }; spQ.onkeydown = ev => { if (ev.key === "Enter" && spQ.value.trim()) runRealSearch(spQ.value.trim()); }; }
  $("welcome").querySelectorAll("[data-url]").forEach(b => b.onclick = () => openInput(b.dataset.url));
  $("welcome").querySelectorAll(".web-res").forEach(a => a.onclick = ev => { ev.preventDefault(); (a.dataset.wiki && a.dataset.url.includes("wikipedia.org")) ? openRealWiki(a.dataset.wiki) : openUrl(a.dataset.url); });
}
function showHome() {
  const e = ERAS[String(nearestEra(Number(year)))]; currentUrl = ""; $("address").value = ""; $("activeTabTitle").textContent = e.browser;
  $("archiveFrame").style.display = "none"; $("archiveFrame").removeAttribute("srcdoc"); $("archiveFrame").src = "about:blank";
  $("loading").classList.remove("show"); $("welcome").innerHTML = getStartPageHTML(e, Number(year)); $("welcome").style.display = "block"; wireWelcomeSearch();
}
async function runRealSearch(query, record = true) {
  focusWin("win-browser"); $("address").value = "https://www.google.com/search?q=" + encodeURIComponent(query);
  $("activeTabTitle").textContent = query + " - Google Search";
  if (record) { historyStack = historyStack.slice(0, historyIndex + 1); historyStack.push({ type: "search", query }); historyIndex = historyStack.length - 1; }
  $("archiveFrame").style.display = "none"; $("welcome").style.display = "none"; $("loading").classList.add("show"); $("loadingText").textContent = `Searching ${query}...`;
  let results = [];
  try { const r = await fetch(`/api/search?q=${encodeURIComponent(query)}`); if (r.ok && r.headers.get("content-type")?.includes("json")) results = (await r.json()).results || []; } catch {}
  if (!results.length) {
    try {
      const w = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=6&utf8=&format=json&origin=*&srsearch=${encodeURIComponent(query)}`).then(r => r.json());
      results = (w.query?.search || []).map(it => ({ title: it.title + " — Wikipedia", url: `https://en.wikipedia.org/wiki/${encodeURIComponent(it.title.replace(/ /g, "_"))}`, snippet: it.snippet.replace(/<[^>]*>/g, ""), wikiTitle: it.title }));
    } catch {}
  }
  $("loading").classList.remove("show"); $("welcome").innerHTML = renderSearchResultsHTML(query, results, Number(year));
  $("welcome").style.display = "block"; $("status").textContent = `Done (${results.length} results)`; wireWelcomeSearch();
}
async function openRealWiki(title, record = true) {
  focusWin("win-browser"); const slug = encodeURIComponent(title.replace(/ /g, "_"));
  currentUrl = `https://en.wikipedia.org/wiki/${slug}`; $("address").value = currentUrl; $("activeTabTitle").textContent = title;
  if (record) { historyStack = historyStack.slice(0, historyIndex + 1); historyStack.push({ type: "wiki", title }); historyIndex = historyStack.length - 1; }
  $("welcome").style.display = "none"; $("archiveFrame").style.display = "none"; $("loading").classList.add("show"); $("loadingText").textContent = `Loading ${title}...`;
  try {
    const data = await fetch(`https://en.wikipedia.org/w/api.php?action=parse&page=${slug}&prop=text&format=json&origin=*&disableeditsection=1&redirects=1`).then(r => r.json());
    const html = data?.parse?.text?.["*"]; if (!html) { show404(currentUrl); return; }
    $("loading").classList.remove("show"); $("archiveFrame").removeAttribute("src");
    $("archiveFrame").srcdoc = `<!doctype html><html><head><base href="https://en.wikipedia.org/wiki/"><style>body{font-family:sans-serif;font-size:13.5px;line-height:1.55;margin:0;padding:16px 20px}img{max-width:100%;height:auto}table.infobox{float:right;margin:0 0 12px 14px;border:1px solid #a2a9b1;background:#f8f9fa;font-size:12px;max-width:250px}.mw-editsection,.reference{display:none}</style></head><body><h1>${esc(data.parse.title||title)}</h1>${html.replace(/src="\/\//g,'src="https://')}<script>document.addEventListener("click",e=>{var a=e.target.closest("a");if(!a)return;var h=a.getAttribute("href")||"";if(h.startsWith("/wiki/")&&!h.includes(":")){e.preventDefault();window.parent.postMessage({type:"openWiki",title:decodeURIComponent(h.slice(6)).replace(/_/g," ")},"*");}else if(a.href&&a.href.startsWith("http")){e.preventDefault();window.parent.postMessage({type:"openUrl",url:a.href},"*");}});<\/script></body></html>`;
    $("archiveFrame").style.display = "block"; $("status").textContent = "Done · Wikipedia";
  } catch { show404(currentUrl); }
}
function show404(rawUrl) {
  playErrorTone(); $("loading").classList.remove("show"); $("welcome").style.display = "none"; $("activeTabTitle").textContent = "404 Not Found";
  $("archiveFrame").removeAttribute("src"); $("archiveFrame").srcdoc = getErrorHTML(rawUrl, year); $("archiveFrame").style.display = "block"; $("status").textContent = "HTTP 404 Not Found";
}
function normalizeUrl(raw) {
  let s = raw.trim(); if (!s) return "";
  if (!/^https?:\/\//i.test(s)) { if (!s.includes(".") || s.includes(" ")) return null; s = "https://" + s; }
  try { const u = new URL(s); return u.hostname.includes(".") ? u.href : null; } catch { return null; }
}
function openInput(raw) { const q = raw.trim(); if (!q) return; const url = normalizeUrl(q); if (url === null) runRealSearch(q); else openUrl(url); }

async function resolveEmbed(targetUrl) {
  if (resolveCache[targetUrl]) return resolveCache[targetUrl];
  let info = {
    original: targetUrl, resolvedUrl: targetUrl,
    ytId: targetUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([^?&#/]+)/i)?.[1] || "",
    igCode: targetUrl.match(/instagram\.com\/(?:p|reel|tv)\/([^/?#]+)/i)?.[1] || "",
    tiktokId: targetUrl.match(/\/video\/(\d+)/)?.[1] || ""
  };
  try {
    const r = await fetch(`/api/resolve?url=${encodeURIComponent(targetUrl)}`);
    if (r.ok) { const d = await r.json(); info = { ...info, ...d }; }
  } catch {}
  resolveCache[targetUrl] = info; return info;
}

function detectPlatform(host) {
  if (host.includes("youtube") || host.includes("youtu.be")) return "youtube";
  if (host.includes("instagram")) return "instagram";
  if (host.includes("tiktok") || host.includes("musical.ly")) return "tiktok";
  if (host.includes("facebook") || host.includes("fb.watch")) return "facebook";
  return null;
}

async function openUrl(url, record = true) {
  focusWin("win-browser"); currentUrl = url; $("address").value = url;
  const host = new URL(url).hostname; $("activeTabTitle").textContent = host;
  if (record) { historyStack = historyStack.slice(0, historyIndex + 1); historyStack.push({ type: "url", url }); historyIndex = historyStack.length - 1; }
  if (host.includes("wikipedia.org") && url.includes("/wiki/")) { openRealWiki(decodeURIComponent(url.split("/wiki/")[1]).replace(/_/g, " "), false); return; }

  const plat = detectPlatform(host);
  if (plat) {
    $("welcome").style.display = "none"; $("archiveFrame").style.display = "none";
    $("loading").classList.add("show"); $("loadingText").textContent = `Loading ${plat}...`;
    const isSpecific = url.includes("/reel/") || url.includes("/video/") || url.includes("/share/") || url.includes("youtu.be") || url.includes("watch?v=");
    const resolved = await resolveEmbed(isSpecific ? url : getEmbedUrl(plat));
    $("loading").classList.remove("show");
    $("archiveFrame").removeAttribute("src"); $("archiveFrame").srcdoc = renderRealSocialEmbed(plat, year, resolved);
    $("archiveFrame").style.display = "block"; $("status").textContent = `Done · ${plat}`; return;
  }

  const portal = getSocialPortalHTML(host, year);
  if (portal) {
    $("welcome").style.display = "none"; $("loading").classList.remove("show");
    $("archiveFrame").removeAttribute("src"); $("archiveFrame").srcdoc = portal; $("archiveFrame").style.display = "block"; return;
  }

  $("welcome").style.display = "none"; $("archiveFrame").style.display = "none"; $("archiveFrame").removeAttribute("srcdoc");
  $("loading").classList.add("show"); $("loadingText").textContent = `Loading ${host}...`;
  let done = false;
  $("archiveFrame").onload = () => { if (!done) { done = true; $("loading").classList.remove("show"); $("archiveFrame").style.display = "block"; $("status").textContent = `Done · ${host}`; } };
  $("archiveFrame").src = `/api/browse?url=${encodeURIComponent(url)}&year=${year}`;
  setTimeout(() => { if (!done && $("loading").classList.contains("show")) { done = true; show404(url); } }, 9000);
}

window.addEventListener("message", async e => {
  if (e.data?.type === "openWiki" && e.data.title) openRealWiki(e.data.title);
  if (e.data?.type === "openUrl" && e.data.url) openUrl(e.data.url);
  if (e.data?.type === "jumpYear" && e.data.year) queueTravel(e.data.year, 10);
  if (e.data?.type === "saveEmbed" && e.data.platform && e.data.url) {
    savedEmbeds[e.data.platform] = e.data.url;
    localStorage.setItem("nt_embeds", JSON.stringify(savedEmbeds));
    const resolved = await resolveEmbed(e.data.url);
    $("archiveFrame").srcdoc = renderRealSocialEmbed(e.data.platform, year, resolved);
  }
});

$("go").onclick = () => { playClick(); openInput($("address").value); };
$("address").addEventListener("keydown", e => { if (e.key === "Enter") openInput($("address").value); });
$("home").onclick = () => { playClick(); showHome(); };
function replayHist(h) { if (!h) showHome(); else if (h.type === "search") runRealSearch(h.query, false); else if (h.type === "wiki") openRealWiki(h.title, false); else openUrl(h.url, false); }
$("refresh").onclick = () => { playClick(); replayHist(historyStack[historyIndex]); };
$("back").onclick = () => { playClick(); if (historyIndex > 0) replayHist(historyStack[--historyIndex]); };
$("forward").onclick = () => { playClick(); if (historyIndex < historyStack.length - 1) replayHist(historyStack[++historyIndex]); };

/* --- Messenger & Games --- */
function sendChat(text, preset = null) {
  if (!text.trim()) return;
  const log = $("chatLog"), e = ERAS[String(nearestEra(Number(year)))];
  log.innerHTML += `<div class="msg me"><span class="who">You</span>${esc(text)}</div>`;
  setTimeout(() => { const m = preset || e.slang.find(s => text.toLowerCase().includes(s.label.slice(0, 4))); log.innerHTML += `<div class="msg bot"><span class="who">${e.botName}</span>${m ? m.reply : "lol"}</div>`; log.scrollTop = log.scrollHeight; tone(760, 0.06, "sine", 0.035); }, 320);
  log.scrollTop = log.scrollHeight;
}
$("chatForm").onsubmit = e => { e.preventDefault(); sendChat($("chatInput").value); $("chatInput").value = ""; };
$("nudgeBtn").onclick = () => { const w = $("win-chat"); w.classList.remove("shake"); void w.offsetWidth; w.classList.add("shake"); [220, 180, 240].forEach((f, i) => tone(f, 0.08, "square", 0.035, i * 0.08)); $("chatLog").innerHTML += `<div class="msg bot"><span class="who">System</span>⚡ Nudge sent!</div>`; $("chatLog").scrollTop = $("chatLog").scrollHeight; };

const canvas = $("gameCanvas"), ctx = canvas.getContext("2d");
let activeGame = "snake", score = 0, best = { snake: 0, dodger: 0 }, snake = [{ x: 8, y: 6 }], dir = { x: 1, y: 0 }, food = { x: 12, y: 6 }, playerX = 160, rocks = [], tickCnt = 0;
function resetGame(m) {
  activeGame = m; score = 0; document.querySelectorAll("#arcadeTabs button").forEach(b => b.classList.toggle("active", b.dataset.game === m));
  if (m === "snake") { snake = [{ x: 8, y: 6 }, { x: 7, y: 6 }, { x: 6, y: 6 }]; dir = { x: 1, y: 0 }; food = { x: 13, y: 6 }; } else { playerX = 160; rocks = []; tickCnt = 0; }
  updateScore();
}
function updateScore() { if (score > best[activeGame]) best[activeGame] = score; $("arcadeScore").textContent = "SCORE: " + score; $("arcadeBest").textContent = "BEST: " + best[activeGame]; }
function stepGame() {
  if (!$("win-arcade").classList.contains("open") || $("win-arcade").classList.contains("minimized")) return;
  ctx.fillStyle = "#050a12"; ctx.fillRect(0, 0, 340, 260);
  if (activeGame === "snake") {
    const h = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (h.x < 0 || h.x >= 17 || h.y < 0 || h.y >= 13 || snake.some(s => s.x === h.x && s.y === h.y)) { playErrorTone(); resetGame("snake"); return; }
    snake.unshift(h);
    if (h.x === food.x && h.y === food.y) { score += 10; updateScore(); tone(880, 0.06, "square", 0.025); food = { x: Math.floor(Math.random() * 17), y: Math.floor(Math.random() * 13) }; } else snake.pop();
    ctx.fillStyle = "#ff4d6d"; ctx.fillRect(food.x * 20 + 2, food.y * 20 + 2, 16, 16);
    snake.forEach((s, i) => { ctx.fillStyle = i === 0 ? "#9cff2e" : "#38e54d"; ctx.fillRect(s.x * 20 + 1, s.y * 20 + 1, 18, 18); });
  } else {
    if (++tickCnt % 4 === 0) { score++; updateScore(); }
    if (Math.random() < 0.18) rocks.push({ x: Math.random() * 320, y: -15, v: 4 + Math.min(5, score / 60) });
    ctx.fillStyle = "#5cc8ff"; ctx.beginPath(); ctx.moveTo(playerX + 12, 230); ctx.lineTo(playerX, 250); ctx.lineTo(playerX + 24, 250); ctx.fill();
    ctx.fillStyle = "#ff9f1c";
    for (let i = rocks.length - 1; i >= 0; i--) {
      const r = rocks[i]; r.y += r.v; ctx.fillRect(r.x, r.y, 16, 16);
      if (r.y > 224 && r.y < 252 && r.x < playerX + 22 && r.x + 16 > playerX + 2) { playErrorTone(); resetGame("dodger"); return; }
      if (r.y > 270) rocks.splice(i, 1);
    }
  }
}
function handleDir(d) {
  if (activeGame === "snake") {
    if (d === "up" && dir.y !== 1) dir = { x: 0, y: -1 }; if (d === "down" && dir.y !== -1) dir = { x: 0, y: 1 };
    if (d === "left" && dir.x !== 1) dir = { x: -1, y: 0 }; if (d === "right" && dir.x !== -1) dir = { x: 1, y: 0 };
  } else { if (d === "left") playerX = Math.max(4, playerX - 26); if (d === "right") playerX = Math.min(312, playerX + 26); }
}
document.querySelectorAll("#arcadeTabs button").forEach(b => b.onclick = () => resetGame(b.dataset.game));
document.querySelectorAll("#touchPad [data-dir]").forEach(b => b.onclick = () => handleDir(b.dataset.dir));
window.addEventListener("keydown", e => {
  if (!$("win-arcade").classList.contains("open")) return;
  if (e.key === "ArrowUp" || e.key === "w") handleDir("up"); if (e.key === "ArrowDown" || e.key === "s") handleDir("down");
  if (e.key === "ArrowLeft" || e.key === "a") handleDir("left"); if (e.key === "ArrowRight" || e.key === "d") handleDir("right");
});
setInterval(stepGame, 125);

/* --- Vertical Year Drum Wheel & Smooth Time Travel --- */
const wheel = $("yearWheel");
let wheelItems = [], wheelDrag = false, dragStartY = 0, dragStartTop = 0, dragMoved = false;
function buildWheel() {
  wheel.innerHTML = `<div class="wheel-spacer"></div>`;
  for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
    const div = document.createElement("div"); div.className = "wheel-item"; div.dataset.y = y; div.textContent = y;
    div.onclick = () => { if (dragMoved) return; const idx = y - MIN_YEAR; Math.round(wheel.scrollTop / ITEM_H) === idx ? queueTravel(y, 10) : wheel.scrollTo({ top: idx * ITEM_H, behavior: "smooth" }); };
    wheel.appendChild(div);
  }
  wheel.innerHTML += `<div class="wheel-spacer"></div>`;
  wheelItems = [...wheel.querySelectorAll(".wheel-item")];
}
function updateWheelVisuals() {
  const centerIdx = Math.max(0, Math.min(MAX_YEAR - MIN_YEAR, Math.round(wheel.scrollTop / ITEM_H))), pos = wheel.scrollTop / ITEM_H;
  wheelItems.forEach((el, i) => {
    const d = Math.abs(i - pos);
    el.style.transform = `scale(${Math.max(0.76, 1.38 - d * 0.28).toFixed(3)})`;
    el.style.opacity = Math.max(0.28, 1 - d * 0.32).toFixed(2);
    el.classList.toggle("center", i === centerIdx);
  });
  const chosen = String(MIN_YEAR + centerIdx);
  $("flyoutOs").textContent = ERAS[String(nearestEra(Number(chosen)))].os;
  return chosen;
}
wheel.addEventListener("scroll", () => { const c = updateWheelVisuals(); if ($("yearFlyout").classList.contains("open") && c !== year && !wheelDrag) queueTravel(c, 650); });
wheel.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; wheelDrag = true; dragMoved = false; dragStartY = e.clientY; dragStartTop = wheel.scrollTop; wheel.setPointerCapture(e.pointerId); });
wheel.addEventListener("pointermove", e => { if (!wheelDrag) return; const dy = e.clientY - dragStartY; if (Math.abs(dy) > 4) dragMoved = true; wheel.scrollTop = dragStartTop - dy; });
wheel.addEventListener("pointerup", () => { if (!wheelDrag) return; wheelDrag = false; const c = updateWheelVisuals(); if (dragMoved && c !== year) queueTravel(c, 500); });
function toggleFlyout(force) {
  const el = $("yearFlyout"), open = force !== undefined ? force : !el.classList.contains("open");
  el.classList.toggle("open", open);
  if (open) { wheel.scrollTop = (Number(year) - MIN_YEAR) * ITEM_H; requestAnimationFrame(updateWheelVisuals); }
}
function finishTravel() {
  if (!isTraveling) return; clearTimeout(travelFinishTimer);
  const dest = pendingYear; setEra(dest); document.body.classList.remove("traveling"); isTraveling = false;
  playOsChime(String(nearestEra(Number(dest))));
}
function beginTravel() {
  if (isTraveling || pendingYear === year) return; isTraveling = true; toggleFlyout(false);
  $("veilYear").textContent = `${year} → ${pendingYear}`;
  $("veilLabel").textContent = ERAS[String(nearestEra(Number(pendingYear)))].os.toUpperCase();
  document.body.classList.add("traveling"); clearTimeout(travelFinishTimer); travelFinishTimer = setTimeout(finishTravel, 420);
}
function queueTravel(v, delay = 550) { pendingYear = String(v); if (isTraveling || pendingYear === year) return; clearTimeout(travelTimer); travelTimer = setTimeout(beginTravel, delay); }

$("clockBtn").onclick = e => { e.stopPropagation(); playClick(); $("startMenu").classList.remove("open"); toggleFlyout(); };
$("flyoutApply").onclick = () => { const c = updateWheelVisuals(); c === year ? toggleFlyout(false) : queueTravel(c, 10); };
document.querySelectorAll("[data-app]").forEach(el => el.addEventListener("click", () => { playClick(); $("startMenu").classList.remove("open"); toggleFlyout(false); focusWin("win-" + el.dataset.app); }));
$("startBtn").onclick = e => { e.stopPropagation(); playClick(); toggleFlyout(false); $("startMenu").classList.toggle("open"); };
document.addEventListener("click", e => {
  if (!e.target.closest("#startMenu") && !e.target.closest("#startBtn")) $("startMenu").classList.remove("open");
  if (!e.target.closest("#yearFlyout") && !e.target.closest("#clockBtn")) $("yearFlyout").classList.remove("open");
});
$("crtBtn").onclick = () => { playClick(); document.body.classList.toggle("crt"); };
$("soundBtn").onclick = () => { soundOn = !soundOn; if (!soundOn) stopMusic(); $("soundBtn").textContent = soundOn ? "🔊" : "🔇"; };
$("dialupBtn").onclick = () => { ensureAudio(); playDialUp(); $("startMenu").classList.remove("open"); };
$("enter").onclick = () => { $("intro").style.display = "none"; ensureAudio(); playOsChime("2004"); focusWin("win-browser"); };
function tick() {
  const d = new Date(); $("clockTime").textContent = d.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  $("clockDate").textContent = `${String(d.getMonth() + 1).padStart(2, "0")}/${String(d.getDate()).padStart(2, "0")}/${year}`;
}
initEq(); buildWheel(); tick(); setInterval(tick, 30000); setEra("2004"); resetGame("snake"); renderTaskbar();
