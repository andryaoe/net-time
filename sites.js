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
      <div style="font-size:38px;margin-bottom:8px">⏳</div>
      <h2 style="margin:0 0 8px">${esc(name)} did not exist in ${yr}</h2>
      <p style="font-size:13.5px;color:#475569;line-height:1.5"><b>${esc(name)}</b> launched in <b>${launched}</b>. ${esc(info)}</p>
      <button onclick="window.parent.postMessage({type:'jumpYear',year:${jumpTo}},'*')" style="margin-top:10px;padding:10px 18px;border:0;border-radius:8px;background:#2563eb;color:#fff;font-weight:bold;cursor:pointer">Travel to ${jumpTo} to see ${esc(name)} →</button>
    </div></body></html>`;
}

function getSocialPortalHTML(host, yr) {
  const y = Number(yr);
  if (host.includes("blogspot") || host.includes("blogger")) {
    if (y < 1999) return notBornYetHTML("Blogspot (Blogger)", 1999, 2004, y, "Created by Pyra Labs in 1999 and acquired by Google in 2003, sparking the global personal blog boom.");
    return `<!doctype html><html><body style="margin:0;background:#e6e9ed;font-family:Georgia,serif;color:#222">
      <div style="background:#ff5722;color:#fff;padding:10px 18px;font-family:Arial,sans-serif;display:flex;justify-content:space-between;align-items:center">
        <b>🅱️ Blogger / Blogspot · ${yr}</b><small>Founded 1999 · Peak Personal Blogging</small>
      </div>
      <div style="max-width:660px;margin:16px auto;display:grid;grid-template-columns:2fr 1fr;gap:14px;padding:0 12px">
        <div style="background:#fff;padding:16px;border:1px solid #ccc">
          <h2 style="margin-top:0;color:#b43">My Digital Diary (${yr})</h2>
          <p style="font-size:14px;line-height:1.6">Just customized my Blogspot HTML template and added a visitor counter! Leave a comment below before I log off for the night.</p>
          <hr><div id="bcm" style="font-size:12px;font-family:Arial">• <b>BloggerBuddy:</b> Nice template! Check my blogspot too!</div><br>
          <input id="bi" placeholder="Post comment..." style="width:68%;padding:4px"> <button onclick="var v=document.getElementById('bi').value;if(v){document.getElementById('bcm').innerHTML+='<br>• <b>You:</b> '+v.replace(/</g,'&lt;');document.getElementById('bi').value=''}">Publish</button>
        </div>
        <div style="background:#fff;padding:12px;border:1px solid #ccc;font-family:Arial;font-size:12px">
          <b>About Me</b><p>Writing daily thoughts since 2003.</p><b>Blog Archive</b><br>▼ ${yr} (24)<br>► ${yr-1} (18)
        </div>
      </div></body></html>`;
  }
  if (host.includes("reddit")) {
    if (y < 2005) return notBornYetHTML("Reddit", 2005, 2009, y, "Founded by Steve Huffman & Alexis Ohanian in 2005, becoming the 'front page of the internet'.");
    return `<!doctype html><html><body style="margin:0;background:#cee3f8;font-family:Verdana,Arial,sans-serif;font-size:12px">
      <div style="background:#fff;padding:8px 14px;border-bottom:1px solid #5f99cf;display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:16px">👽 reddit (${yr})</b>
        <a href="https://www.reddit.com/" target="_blank" rel="noopener noreferrer" style="color:#369;font-size:11px">Open Real reddit.com ↗</a>
      </div>
      <div style="background:#fff;max-width:640px;margin:10px auto;padding:10px">
        ${[["Welcome to r/nostalgia — what was your first website?", 1420, "r/nostalgia"],["AMA: I built a virtual desktop time machine in Termux", 894, "r/webdev"],["Found my old 2004 Winamp skin collection!", 631, "r/pics"]].map((p,i)=>`
        <div style="display:flex;gap:10px;padding:8px 0;border-bottom:1px solid #eee;align-items:center">
          <div style="text-align:center;min-width:42px"><button onclick="var s=document.getElementById('rv${i}');s.textContent=+s.textContent+1" style="border:0;background:none;cursor:pointer;font-size:14px">▲</button><div id="rv${i}" style="font-weight:bold;color:#ff4500">${p[1]}</div></div>
          <div><b style="color:#00f;font-size:13.5px">${p[0]}</b><br><small style="color:#777">submitted to <b>${p[2]}</b> · Founded 2005</small></div>
        </div>`).join("")}
      </div></body></html>`;
  }
  if (host.includes("instagram")) {
    if (y < 2010) return notBornYetHTML("Instagram", 2010, 2012, y, "Launched in Oct 2010 for square mobile photos with retro filters, acquired by Meta in 2012, added Stories in 2016 and Reels in 2020.");
    const isClassic = y <= 2015;
    return `<!doctype html><html><body style="margin:0;background:#fafafa;font-family:system-ui,sans-serif;font-size:13px">
      <div style="background:${isClassic?"#3f729b":"#fff"};color:${isClassic?"#fff":"#111"};padding:10px 16px;border-bottom:1px solid #dbdbdb;display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:18px;font-family:Georgia,serif">Instagram · ${yr}</b>
        <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" style="font-size:11px;color:${isClassic?"#fff":"#0095f6"};text-decoration:none">Open Real Instagram ↗</a>
      </div>
      <div style="max-width:420px;margin:14px auto;background:#fff;border:1px solid #dbdbdb;border-radius:6px;overflow:hidden">
        ${!isClassic?`<div style="display:flex;gap:10px;padding:10px;border-bottom:1px solid #efefef;font-size:11px;text-align:center"><div><div style="width:44px;height:44px;border-radius:50%;border:2px solid #e1306c;line-height:40px;font-size:20px">📸</div>Your Story</div><div><div style="width:44px;height:44px;border-radius:50%;border:2px solid #e1306c;line-height:40px;font-size:20px">🌆</div>retro_era</div></div>`:""}
        <div style="padding:10px;font-weight:bold">📷 retro_traveler · <small style="font-weight:normal;color:#777">${isClassic?"Square Era (2010–2015)":"Stories & Reels Era"}</small></div>
        <div id="igPic" style="height:240px;background:linear-gradient(135deg,#ff9a9e,#fad0c4,#a18cd1);display:flex;align-items:center;justify-content:center;font-size:68px">🌇</div>
        <div style="padding:10px;display:flex;gap:6px;flex-wrap:wrap;border-bottom:1px solid #efefef">
          <small style="width:100%;color:#666">Try Classic IG Filter:</small>
          <button onclick="document.getElementById('igPic').style.filter='none'">Normal</button>
          <button onclick="document.getElementById('igPic').style.filter='sepia(.45) contrast(1.2)'">1977</button>
          <button onclick="document.getElementById('igPic').style.filter='contrast(1.4) saturate(1.6)'">Toaster</button>
          <button onclick="document.getElementById('igPic').style.filter='grayscale(1)'">Inkwell</button>
        </div>
        <div style="padding:10px"><button onclick="this.textContent='❤️ 2,012 likes'" style="border:0;background:none;font-size:14px;cursor:pointer;padding:0">🤍 2,011 likes</button></div>
      </div></body></html>`;
  }
  if (host.includes("tiktok") || host.includes("musical.ly")) {
    if (y < 2016) return notBornYetHTML("TikTok", 2016, 2020, y, "Started as Musical.ly (2014) and Douyin/TikTok (Sept 2016), exploding globally in 2018–2020.");
    return `<!doctype html><html><body style="margin:0;background:#000;color:#fff;font-family:system-ui,sans-serif;text-align:center">
      <div style="padding:10px 16px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #222">
        <b>🎵 ${y <= 2017 ? "musical.ly / TikTok" : "TikTok · For You"} (${yr})</b>
        <a href="https://www.tiktok.com/" target="_blank" rel="noopener noreferrer" style="color:#fe2c55;font-size:11px;text-decoration:none">Open Real TikTok ↗</a>
      </div>
      <div style="max-width:320px;height:360px;margin:14px auto;background:linear-gradient(160deg,#1f1c2c,#928dab);border-radius:14px;position:relative;display:flex;flex-direction:column;justify-content:space-between;padding:16px">
        <div style="font-size:11px;background:rgba(0,0,0,.45);padding:4px 10px;border-radius:99px;align-self:center">Following | <b>For You</b></div>
        <div id="ttVid" style="font-size:64px">🕺🎶</div>
        <div style="display:flex;justify-content:space-between;align-items:flex-end;text-align:left">
          <div><b>@nostalgia_fyp</b><br><small id="ttCap">${y<=2017?"15s lip-sync challenge!":"POV: browsing the 2020s internet #fyp"}</small></div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button onclick="this.textContent='❤️ 99K'" style="background:none;border:0;color:#fff;font-size:18px;cursor:pointer">🤍</button>
            <button onclick="var e=['🕺🎶','☕📱','⚰️🕺','🎮🔥'];var c=['Dance trend!','Dalgona coffee!','Coffin dance!','Gaming clip!'];var i=Math.floor(Math.random()*4);document.getElementById('ttVid').textContent=e[i];document.getElementById('ttCap').textContent=c[i]" style="background:#fe2c55;border:0;color:#fff;padding:5px 8px;border-radius:8px;font-size:11px;cursor:pointer">Next ▼</button>
          </div>
        </div>
      </div></body></html>`;
  }
  if (host.includes("facebook")) {
    if (y < 2004) return notBornYetHTML("Facebook", 2004, 2004, y, "Launched as TheFacebook at Harvard in February 2004.");
    const isEarly = y <= 2006, bg = y <= 2016 ? "#3b5998" : "#1877f2";
    return `<!doctype html><html><body style="margin:0;background:#e9ebee;font-family:Helvetica,Arial,sans-serif;font-size:13px">
      <div style="background:${bg};color:#fff;padding:10px 18px;display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:20px">${isEarly?"[ thefacebook ]":"facebook"} · ${yr}</b>
        <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" style="color:#fff;font-size:11px;background:rgba(255,255,255,.2);padding:4px 9px;border-radius:5px;text-decoration:none">Open Real facebook.com ↗</a>
      </div>
      <div style="max-width:540px;margin:14px auto;padding:0 12px">
        <div style="background:#fff;border:1px solid #dddfe2;border-radius:6px;padding:12px;margin-bottom:10px">
          <div style="display:flex;gap:6px"><input id="fbIn" placeholder="What's on your mind (${yr})?" style="flex:1;padding:7px;border:1px solid #ccd0d5;border-radius:6px"><button onclick="var v=document.getElementById('fbIn').value;if(v){document.getElementById('fbF').innerHTML='<div style=\\'background:#fff;border:1px solid #dddfe2;border-radius:6px;padding:12px;margin-bottom:8px\\'><b>You</b> · <small>Just now</small><p>'+v.replace(/</g,'&lt;')+'</p></div>'+document.getElementById('fbF').innerHTML;document.getElementById('fbIn').value=''}" style="padding:7px 14px;border:0;border-radius:6px;background:${bg};color:#fff;font-weight:bold">Post</button></div>
        </div>
        <div id="fbF"><div style="background:#fff;border:1px solid #dddfe2;border-radius:6px;padding:12px"><b>Mark Zuckerberg</b> · <small>${yr}</small><p>${isEarly?"Launched TheFacebook at Harvard (Feb 2004).":"Connecting the world on Facebook."}</p><button onclick="this.textContent='👍 Liked (1,421)'">👍 Like (1,420)</button></div></div>
      </div></body></html>`;
  }
  if (host.includes("youtube")) {
    if (y < 2005) return notBornYetHTML("YouTube", 2005, 2009, y, "Founded in February 2005; 'Me at the zoo' was uploaded in April 2005.");
    return `<!doctype html><html><body style="margin:0;background:#fff;font-family:Arial,sans-serif;font-size:13px">
      <div style="padding:10px 16px;border-bottom:1px solid #e5e5e5;display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:20px">You<span style="background:#e00;color:#fff;padding:1px 6px;border-radius:4px">Tube</span> (${yr})</b>
        <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" style="font-size:11px;padding:5px 10px;background:#f1f1f1;color:#111;border-radius:6px;text-decoration:none">Open Real youtube.com ↗</a>
      </div>
      <div style="max-width:540px;margin:14px auto;padding:0 14px">
        <div style="background:#000;color:#fff;height:200px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-direction:column"><div style="font-size:44px">▶</div><small>YouTube Player · ${yr}</small></div>
        <h3 style="margin:10px 0 4px">Viral Video Archive (${yr})</h3>
        <button style="background:#c00;color:#fff;border:0;padding:7px 14px;border-radius:4px;font-weight:bold" onclick="this.textContent='Subscribed ✓'">Subscribe</button>
      </div></body></html>`;
  }
  return null;
}

function getErrorHTML(url, yr, style) {
  return `<!doctype html><html><body style="font-family:system-ui,sans-serif;padding:32px;color:#334155;background:#f8fafc"><div style="max-width:460px;margin:0 auto"><h2>HTTP 404 — Not Found</h2><p style="font-size:13px;color:#64748b">${esc(url)} (${yr})</p><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 14px;background:#2563eb;color:#fff;border-radius:6px;text-decoration:none;font-size:12px">Open Live Site ↗</a></div></body></html>`;
}
