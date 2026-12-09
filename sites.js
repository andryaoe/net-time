const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function getStartPageHTML(era, yr) {
  const btns = era.sites.map(s => `<button class="tile" data-url="${esc(s.url)}" style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;text-align:left;cursor:pointer"><b style="display:block;font-size:12.5px;color:#1e3a8a">${esc(s.name)}</b><small style="color:#64748b;font-size:10.5px">${esc(s.url)}</small></button>`).join("");
  if (yr <= 2000) return `
    <div style="background:#fff;min-height:100%;padding:20px;font-family:Times New Roman,serif;color:#000;text-align:center">
      <div style="font-size:32px;font-weight:bold;color:#900">Netscape Netcenter · ${yr}</div><hr style="max-width:520px;border:1px solid #999">
      <div style="margin:14px 0"><input id="spQ" placeholder="Search the Web..." style="width:230px;padding:4px"> <button id="spGo">Search</button></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;max-width:540px;margin:16px auto">${btns}</div>
    </div>`;
  if (yr <= 2009) return `
    <div style="background:#fff;min-height:100%;padding:34px 18px;font-family:Arial,sans-serif;text-align:center">
      <div style="font-size:48px;font-weight:bold;letter-spacing:-2px;margin-bottom:14px"><span style="color:#1852d6">G</span><span style="color:#d62d20">o</span><span style="color:#ffa700">o</span><span style="color:#1852d6">g</span><span style="color:#008744">l</span><span style="color:#d62d20">e</span></div>
      <input id="spQ" placeholder="Search the web..." style="width:min(360px,85%);padding:7px;border:1px solid #8aa;font-size:14px">
      <div style="margin:10px 0 22px"><button id="spGo" style="padding:5px 14px;background:#f2f2f2;border:1px solid #999">Google Search</button></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;max-width:560px;margin:0 auto">${btns}</div>
    </div>`;
  return `
    <div style="background:#fff;min-height:100%;padding:36px 18px;font-family:system-ui,sans-serif;text-align:center">
      <div style="font-size:44px;font-weight:700;letter-spacing:-1px;margin-bottom:16px"><span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">l</span><span style="color:#ea4335">e</span></div>
      <input id="spQ" placeholder="Search Google or type a URL" style="width:min(420px,88%);padding:11px 18px;border-radius:99px;border:1px solid #dfe1e5;font-size:14px;box-shadow:0 1px 6px rgba(32,33,36,.15)">
      <div style="margin-top:12px"><button id="spGo" style="padding:7px 16px;border-radius:5px;border:1px solid #f8f9fa;background:#f8f9fa;color:#3c4043;font-size:12.5px">Google Search</button></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;max-width:540px;margin:24px auto">${btns}</div>
    </div>`;
}

function renderSearchResultsHTML(query, items, yr) {
  const isOld = yr <= 2009;
  const header = isOld
    ? `<div style="display:flex;align-items:center;gap:12px;padding:10px 16px;border-bottom:1px solid #ccc;background:#f5f5f5;flex-wrap:wrap">
         <b style="font-size:22px;font-family:Arial"><span style="color:#1852d6">G</span><span style="color:#d62d20">o</span><span style="color:#ffa700">o</span><span style="color:#1852d6">g</span><span style="color:#008744">l</span><span style="color:#d62d20">e</span></b>
         <input id="spQ" value="${esc(query)}" style="flex:1;min-width:170px;max-width:360px;padding:5px"> <button id="spGo">Search</button>
       </div><div style="background:#e5ecf9;padding:4px 16px;font-size:11px;color:#333;border-bottom:1px solid #36c">Web · About ${items.length * 142000} results</div>`
    : `<div style="display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid #ebebeb;background:#fff;flex-wrap:wrap">
         <b style="font-size:21px"><span style="color:#4285f4">G</span><span style="color:#ea4335">o</span><span style="color:#fbbc05">o</span><span style="color:#4285f4">g</span><span style="color:#34a853">l</span><span style="color:#ea4335">e</span></b>
         <input id="spQ" value="${esc(query)}" style="flex:1;min-width:170px;max-width:440px;padding:8px 15px;border-radius:99px;border:1px solid #dfe1e5"> <button id="spGo" style="padding:8px 16px;border-radius:99px;border:0;background:#1a73e8;color:#fff">Search</button>
       </div>`;

  const list = items.map(it => `
    <div style="margin-bottom:18px;max-width:640px">
      <div style="color:#202124;font-size:11.5px;margin-bottom:2px">${esc(it.url)}</div>
      <a href="#" class="web-res" data-url="${esc(it.url)}" data-wiki="${esc(it.wikiTitle || "")}" style="color:#1a0dab;font-size:16.5px;font-weight:500;text-decoration:none">${esc(it.title)}</a>
      <div style="color:#4d5156;font-size:12.5px;line-height:1.45;margin-top:3px">${esc(it.snippet)}</div>
    </div>`).join("");

  return `<div style="background:#fff;min-height:100%;font-family:Arial,sans-serif">${header}<div style="padding:16px 20px">${items.length ? list : `<p style="color:#666">No results found for <b>${esc(query)}</b>.</p>`}</div></div>`;
}

function getSocialPortalHTML(host, yr) {
  const y = Number(yr);
  if (host.includes("facebook")) {
    const isEarly = y <= 2006, isClassic = y <= 2016;
    const brand = isEarly ? "[ thefacebook ]" : "facebook";
    const bg = isEarly || isClassic ? "#3b5998" : "#1877f2";
    return `<!doctype html><html><body style="margin:0;background:${isEarly||isClassic?"#e9ebee":"#f0f2f5"};font-family:Helvetica,Arial,sans-serif;font-size:13px">
      <div style="background:${bg};color:#fff;padding:10px 18px;display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:20px;letter-spacing:-.5px">${brand}</b>
        <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" style="color:#fff;font-size:11px;background:rgba(255,255,255,.2);padding:4px 9px;border-radius:5px;text-decoration:none">Open Real facebook.com ↗</a>
      </div>
      <div style="max-width:560px;margin:16px auto;padding:0 12px">
        <div style="background:#fff;border:1px solid #dddfe2;border-radius:${isEarly?0:8}px;padding:12px;margin-bottom:12px">
          <b>${isEarly?"Update Profile Status":"What's on your mind?"}</b>
          <div style="display:flex;gap:6px;margin-top:8px">
            <input id="fbIn" placeholder="Write a status (${yr})..." style="flex:1;padding:7px;border:1px solid #ccd0d5;border-radius:6px">
            <button onclick="var v=document.getElementById('fbIn').value;if(v){document.getElementById('fbFeed').innerHTML='<div style=\\'background:#fff;border:1px solid #dddfe2;border-radius:8px;padding:12px;margin-bottom:10px\\'><b>You</b> · <small>Just now</small><p>'+v.replace(/</g,'&lt;')+'</p><button onclick=\\'this.textContent=&quot;👍 Liked (1)&quot;\\'>👍 Like</button></div>'+document.getElementById('fbFeed').innerHTML;document.getElementById('fbIn').value=''}" style="padding:7px 14px;border:0;border-radius:6px;background:${bg};color:#fff;font-weight:bold">Post</button>
          </div>
        </div>
        <div id="fbFeed">
          <div style="background:#fff;border:1px solid #dddfe2;border-radius:${isEarly?0:8}px;padding:12px;margin-bottom:10px">
            <b>Mark Zuckerberg</b> · <small style="color:#65676b">${yr}</small>
            <p>${isEarly?"Welcome to TheFacebook! Online directory connecting university students.":"Connecting people around the world on Facebook."}</p>
            <button onclick="this.textContent='👍 Liked (1,421)'">👍 Like (1,420)</button>
          </div>
        </div>
      </div></body></html>`;
  }
  if (host.includes("youtube")) {
    return `<!doctype html><html><body style="margin:0;background:#fff;font-family:Arial,sans-serif;font-size:13px">
      <div style="padding:10px 16px;border-bottom:1px solid #e5e5e5;display:flex;justify-content:space-between;align-items:center">
        <b style="font-size:20px">You<span style="background:#e00;color:#fff;padding:1px 6px;border-radius:4px">Tube</span> (${yr})</b>
        <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" style="font-size:11px;padding:5px 10px;background:#f1f1f1;color:#111;border-radius:6px;text-decoration:none">Open Real youtube.com ↗</a>
      </div>
      <div style="max-width:560px;margin:16px auto;padding:0 14px">
        <div style="background:#000;color:#fff;height:210px;border-radius:8px;display:flex;align-items:center;justify-content:center;flex-direction:column"><div style="font-size:44px">▶</div><small>YouTube Archive Player · ${yr}</small></div>
        <h3 style="margin:10px 0 4px">Me at the zoo / Viral Archive (${yr})</h3>
        <button style="background:#cc0000;color:#fff;border:0;padding:7px 14px;border-radius:4px;font-weight:bold" onclick="this.textContent='Subscribed ✓'">Subscribe</button>
      </div></body></html>`;
  }
  return null;
}

function getErrorHTML(url, yr, style) {
  return `<!doctype html><html><body style="font-family:system-ui,sans-serif;padding:32px;color:#334155;background:#f8fafc">
    <div style="max-width:460px;margin:0 auto"><h2>HTTP 404 — Not Found</h2><p style="font-size:13px;color:#64748b">${esc(url)} (${yr})</p>
    <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 14px;background:#2563eb;color:#fff;border-radius:6px;text-decoration:none;font-size:12px">Open Live Site ↗</a></div></body></html>`;
}
