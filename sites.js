const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function getStartPageHTML(era, yr) {
  const btns = era.sites.map(s => `<button class="tile" data-url="${esc(s.url)}" style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;text-align:left;cursor:pointer"><b style="display:block;font-size:12.5px;color:#1e3a8a">${esc(s.name)}</b><small style="color:#64748b;font-size:10.5px">${esc(s.url)}</small></button>`).join("");
  if (yr <= 2000) return `<div style="background:#fff;min-height:100%;padding:20px;font-family:Times New Roman,serif;color:#000;text-align:center"><div style="font-size:32px;font-weight:bold;color:#900">Netscape Netcenter · ${yr}</div><hr style="max-width:520px;border:1px solid #999"><div style="margin:14px 0"><input id="spQ" placeholder="Search the Web..." style="width:230px;padding:4px"> <button id="spGo">Search</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;max-width:540px;margin:16px auto">${btns}</div></div>`;
  if (yr <= 2009) return `<div style="background:#fff;min-height:100%;padding:34px 18px;font-family:Arial,sans-serif;text-align:center"><div style="font-size:48px;font-weight:bold;letter-spacing:-2px;margin-bottom:14px"><span style="color:#1852d6">G</span><span style="color:#d62d20">o</span><span style="color:#ffa700">o</span><span style="color:#1852d6">g</span><span style="color:#008744">l</span><span style="color:#d62d20">e</span></div><input id="spQ" placeholder="Search the web..." style="width:min(360px,85%);padding:7px;border:1px solid #8aa;font-size:14px"><div style="margin:10px 0 22px"><button id="spGo" style="padding:5px 14px;background:#f2f2f2;border:1px solid #999">Google Search</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;max-width:560px;margin:0 auto">${btns}</div></div>`;
  return `<div style="background:#fff;min-height:100%;padding:36px 18px;font-family:system-ui,sans-serif;text-align:center"><div style="font-size:44px;font-weight:700;letter-spacing:-1px;margin-bottom:16px"><span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">l</span><span style="color:#ea4335">e</span></div><input id="spQ" placeholder="Search Google or type a URL" style="width:min(420px,88%);padding:11px 18px;border-radius:99px;border:1px solid #dfe1e5;font-size:14px;box-shadow:0 1px 6px rgba(32,33,36,.15)"><div style="margin-top:12px"><button id="spGo" style="padding:7px 16px;border-radius:5px;border:1px solid #f8f9fa;background:#f8f9fa;color:#3c4043;font-size:12.5px">Google Search</button></div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;max-width:540px;margin:24px auto">${btns}</div></div>`;
}

function renderSearchResultsHTML(query, items, yr) {
  const isOld = yr <= 2009;
  const header = isOld
    ? `<div style="display:flex;align-items:center;gap:12px;padding:10px 16px;border-bottom:1px solid #ccc;background:#f5f5f5;flex-wrap:wrap"><b style="font-size:22px;font-family:Arial"><span style="color:#1852d6">G</span><span style="color:#d62d20">o</span><span style="color:#ffa700">o</span><span style="color:#1852d6">g</span><span style="color:#008744">l</span><span style="color:#d62d20">e</span></b><input id="spQ" value="${esc(query)}" style="flex:1;min-width:170px;max-width:360px;padding:5px"> <button id="spGo">Search</button></div>`
    : `<div style="display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid #ebebeb;background:#fff;flex-wrap:wrap"><b style="font-size:21px"><span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">l</span><span style="color:#ea4335">e</span></b><input id="spQ" value="${esc(query)}" style="flex:1;min-width:170px;max-width:440px;padding:8px 15px;border-radius:99px;border:1px solid #dfe1e5"> <button id="spGo" style="padding:8px 16px;border-radius:99px;border:0;background:#1a73e8;color:#fff">Search</button></div>`;
  const list = items.map(it => `<div style="margin-bottom:18px;max-width:640px"><div style="color:#202124;font-size:11.5px;margin-bottom:2px">${esc(it.url)}</div><a href="#" class="web-res" data-url="${esc(it.url)}" data-wiki="${esc(it.wikiTitle || "")}" style="color:#1a0dab;font-size:16.5px;font-weight:500;text-decoration:none">${esc(it.title)}</a><div style="color:#4d5156;font-size:12.5px;line-height:1.45;margin-top:3px">${esc(it.snippet)}</div></div>`).join("");
  return `<div style="background:#fff;min-height:100%;font-family:Arial,sans-serif">${header}<div style="padding:16px 20px">${items.length ? list : `<p style="color:#666">No results found for <b>${esc(query)}</b>.</p>`}</div></div>`;
}

function notBornYetHTML(name, launched, jumpTo, yr, info) {
  return `<!doctype html><html><body style="font-family:system-ui,sans-serif;background:#f8fafc;color:#1e293b;padding:32px;text-align:center">
    <div style="max-width:460px;margin:16px auto;background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:24px;box-shadow:0 6px 20px #0001">
      <div style="font-size:38px;margin-bottom:8px">⏳</div><h2 style="margin:0 0 8px">${esc(name)} did not exist in ${yr}</h2>
      <p style="font-size:13.5px;color:#475569;line-height:1.5"><b>${esc(name)}</b> launched in <b>${launched}</b>. ${esc(info)}</p>
      <button onclick="window.parent.postMessage({type:'jumpYear',year:${jumpTo}},'*')" style="margin-top:10px;padding:10px 18px;border:0;border-radius:8px;background:#2563eb;color:#fff;font-weight:bold;cursor:pointer">Travel to ${jumpTo} to see ${esc(name)} →</button>
    </div></body></html>`;
}

function embedBar(platform, currentLink, bg, fg) {
  return `<div style="padding:8px 12px;background:${bg};color:${fg};display:flex;gap:6px;align-items:center;flex-wrap:wrap;font-size:11.5px;border-bottom:1px solid rgba(128,128,128,.25)">
    <b>${platform.toUpperCase()}</b>
    <input id="eIn" value="${esc(currentLink)}" placeholder="Paste your ${platform} post/video link..." style="flex:1;min-width:150px;padding:5px 8px;border-radius:5px;border:1px solid rgba(128,128,128,.4)">
    <button onclick="var v=document.getElementById('eIn').value.trim();if(v)window.parent.postMessage({type:'saveEmbed',platform:'${platform}',url:v},'*')" style="padding:5px 10px;border:0;border-radius:5px;background:#2563eb;color:#fff;font-weight:bold;cursor:pointer">Load</button>
    <a href="${esc(currentLink)}" target="_blank" rel="noopener noreferrer" style="color:${fg};font-weight:bold;text-decoration:none;padding:4px 7px;border:1px solid currentColor;border-radius:5px">Open ↗</a>
  </div>`;
}

function renderRealSocialEmbed(platform, yr, resolved) {
  const y = Number(yr);
  if (platform === "youtube") {
    if (y < 2005) return notBornYetHTML("YouTube", 2005, 2009, y, "Founded in Feb 2005; changed internet video forever.");
    const vid = resolved.ytId || "2muVVnWAXmM";
    return `<!doctype html><html><body style="margin:0;background:#0f0f0f;color:#fff;font-family:system-ui,sans-serif">
      ${embedBar("youtube", resolved.original, "#181818", "#fff")}
      <div style="max-width:680px;margin:14px auto;padding:0 12px">
        <div style="position:relative;padding-top:56.25%;background:#000;border-radius:10px;overflow:hidden">
          <iframe src="https://www.youtube.com/embed/${esc(vid)}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
      </div></body></html>`;
  }
  if (platform === "instagram") {
    if (y < 2010) return notBornYetHTML("Instagram", 2010, 2012, y, "Launched Oct 2010; Stories added 2016, Reels added 2020.");
    const code = resolved.igCode || "DSRiMJpkhzD";
    return `<!doctype html><html><body style="margin:0;background:#fafafa;color:#111;font-family:system-ui,sans-serif">
      ${embedBar("instagram", resolved.original, "#fff", "#111")}
      <div style="max-width:410px;margin:12px auto;padding:0 10px">
        <iframe src="https://www.instagram.com/reel/${esc(code)}/embed/" style="width:100%;height:500px;border:1px solid #dbdbdb;border-radius:8px;background:#fff" allowfullscreen></iframe>
      </div></body></html>`;
  }
  if (platform === "tiktok") {
    if (y < 2016) return notBornYetHTML("TikTok", 2016, 2020, y, "Launched as Douyin/TikTok in Sept 2016 after Musical.ly (2014).");
    const tid = resolved.tiktokId;
    const player = tid
      ? `<iframe src="https://www.tiktok.com/player/v1/${esc(tid)}?music_info=1&description=1" style="width:100%;max-width:340px;height:520px;border:0;border-radius:12px;background:#000" allow="fullscreen" allowfullscreen></iframe>`
      : `<div style="max-width:340px;margin:24px auto;padding:22px;background:#161823;border:1px solid #2f3346;border-radius:12px;text-align:center">
           <div style="font-size:40px">🎵</div><h3>TikTok Video</h3>
           <p style="font-size:12.5px;color:#cbd5e1">Shortlink detected. Click below to watch directly, or paste the full <i>tiktok.com/@user/video/ID</i> URL above to embed inline.</p>
           <a href="${esc(resolved.resolvedUrl || resolved.original)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:8px;padding:9px 16px;background:#fe2c55;color:#fff;border-radius:8px;text-decoration:none;font-weight:bold">Watch on TikTok ↗</a>
         </div>`;
    return `<!doctype html><html><body style="margin:0;background:#000;color:#fff;font-family:system-ui,sans-serif;text-align:center">
      ${embedBar("tiktok", resolved.original, "#121212", "#fff")}
      <div style="padding:12px">${player}</div></body></html>`;
  }
  if (platform === "facebook") {
    if (y < 2004) return notBornYetHTML("Facebook", 2004, 2004, y, "Launched as TheFacebook at Harvard in February 2004.");
    const fbHref = resolved.resolvedUrl || resolved.original;
    const plugin = fbHref.includes("/posts/") || fbHref.includes("/photo") ? "post.php" : "video.php";
    return `<!doctype html><html><body style="margin:0;background:#f0f2f5;color:#111;font-family:Helvetica,Arial,sans-serif">
      ${embedBar("facebook", resolved.original, "#3b5998", "#fff")}
      <div style="max-width:460px;margin:14px auto;padding:0 10px;text-align:center">
        <iframe src="https://www.facebook.com/plugins/${plugin}?href=${encodeURIComponent(fbHref)}&show_text=true&width=420" style="width:100%;min-height:460px;border:0;overflow:hidden;background:#fff;border-radius:8px" allowfullscreen="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"></iframe>
        <p style="font-size:11px;color:#65676b">If Facebook restricts embedding for share links, click <b>Open ↗</b> above or paste the direct <i>/reel/</i> URL.</p>
      </div></body></html>`;
  }
  return null;
}

function getSocialPortalHTML(host, yr) {
  const y = Number(yr);
  if (host.includes("blogspot") || host.includes("blogger")) {
    if (y < 1999) return notBornYetHTML("Blogspot", 1999, 2004, y, "Created in 1999, sparking the personal blogging boom.");
    return `<!doctype html><html><body style="margin:0;background:#e6e9ed;font-family:Georgia,serif;color:#222"><div style="background:#ff5722;color:#fff;padding:10px 18px;font-family:Arial"><b>🅱️ Blogger / Blogspot · ${yr}</b></div><div style="max-width:600px;margin:16px auto;background:#fff;padding:16px;border:1px solid #ccc"><h2 style="margin-top:0;color:#b43">My Digital Diary (${yr})</h2><p>Customizing HTML templates and sharing life updates on Blogspot!</p></div></body></html>`;
  }
  if (host.includes("reddit")) {
    if (y < 2005) return notBornYetHTML("Reddit", 2005, 2009, y, "Founded in 2005 as the front page of the internet.");
    return `<!doctype html><html><body style="margin:0;background:#cee3f8;font-family:Verdana,sans-serif;font-size:12px"><div style="background:#fff;padding:8px 14px;border-bottom:1px solid #5f99cf;display:flex;justify-content:space-between"><b>👽 reddit (${yr})</b><a href="https://www.reddit.com/" target="_blank" rel="noopener noreferrer">Open Real reddit.com ↗</a></div><div style="background:#fff;max-width:620px;margin:10px auto;padding:12px"><b>▲ 1,420 · r/nostalgia:</b> What was the first website you visited?</div></body></html>`;
  }
  return null;
}

function getErrorHTML(url, yr) {
  return `<!doctype html><html><body style="font-family:system-ui,sans-serif;padding:32px;color:#334155;background:#f8fafc"><div style="max-width:460px;margin:0 auto"><h2>HTTP 404 — Not Found</h2><p style="font-size:13px;color:#64748b">${esc(url)} (${yr})</p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 14px;background:#2563eb;color:#fff;border-radius:6px;text-decoration:none;font-size:12px">Open Live Site ↗</a></div></body></html>`;
}
