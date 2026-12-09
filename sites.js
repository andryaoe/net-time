const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function getStartPageHTML(era, yr) {
  const btns = era.sites.map(s => `<button class="tile" data-url="${esc(s.url)}" style="padding:10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;text-align:left;cursor:pointer"><b style="display:block;font-size:12.5px;color:#1e3a8a">${esc(s.name)}</b><small style="color:#64748b;font-size:10.5px">${esc(s.url)}</small></button>`).join("");
  if (yr <= 2000) return `
    <div style="background:#fff;min-height:100%;padding:20px;font-family:Times New Roman,serif;color:#000;text-align:center">
      <div style="font-size:32px;font-weight:bold;color:#900">Netscape Netcenter · ${yr}</div>
      <hr style="max-width:520px;border:1px solid #999">
      <div style="margin:14px 0"><input id="spQ" placeholder="Search the Web..." style="width:230px;padding:4px"> <button id="spGo">Search</button></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;max-width:540px;margin:16px auto">${btns}</div>
    </div>`;
  if (yr <= 2009) return `
    <div style="background:#fff;min-height:100%;padding:34px 18px;font-family:Arial,sans-serif;text-align:center">
      <div style="font-size:48px;font-weight:bold;letter-spacing:-2px;margin-bottom:14px"><span style="color:#1852d6">G</span><span style="color:#d62d20">o</span><span style="color:#ffa700">o</span><span style="color:#1852d6">g</span><span style="color:#008744">l</span><span style="color:#d62d20">e</span></div>
      <div><input id="spQ" placeholder="Search the web..." style="width:min(360px,85%);padding:7px;border:1px solid #8aa;font-size:14px"></div>
      <div style="margin:10px 0 22px"><button id="spGo" style="padding:5px 14px;background:#f2f2f2;border:1px solid #999">Google Search</button></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;max-width:560px;margin:0 auto">${btns}</div>
    </div>`;
  return `
    <div style="background:#f8fafc;min-height:100%;padding:34px 18px;font-family:system-ui,sans-serif;text-align:center">
      <div style="font-size:36px;font-weight:800;color:#1e293b;margin-bottom:16px">Google</div>
      <input id="spQ" placeholder="Search Google or type a URL" style="width:min(400px,88%);padding:10px 16px;border-radius:99px;border:1px solid #cbd5e1;font-size:13.5px;box-shadow:0 2px 8px #0001">
      <div style="margin-top:10px"><button id="spGo" style="padding:6px 14px;border-radius:6px;border:1px solid #cbd5e1;background:#fff;font-size:12px">Google Search</button></div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:10px;max-width:540px;margin:22px auto">${btns}</div>
    </div>`;
}

function renderSearchResultsHTML(query, wikiItems, iaItems, yr) {
  const isOld = yr <= 2009;
  const header = isOld
    ? `<div style="display:flex;align-items:center;gap:12px;padding:10px 16px;border-bottom:1px solid #ccc;background:#f5f5f5;flex-wrap:wrap">
         <b style="font-size:22px;font-family:Arial"><span style="color:#1852d6">G</span><span style="color:#d62d20">o</span><span style="color:#ffa700">o</span><span style="color:#1852d6">g</span><span style="color:#008744">l</span><span style="color:#d62d20">e</span></b>
         <input id="spQ" value="${esc(query)}" style="flex:1;min-width:180px;max-width:360px;padding:5px"> <button id="spGo">Search</button>
       </div>
       <div style="background:#e5ecf9;padding:4px 16px;font-size:11px;color:#333;border-bottom:1px solid #36c">Web · Results for <b>${esc(query)}</b></div>`
    : `<div style="display:flex;align-items:center;gap:12px;padding:12px 18px;border-bottom:1px solid #e2e8f0;background:#fff;flex-wrap:wrap">
         <b style="font-size:20px;color:#1e293b">Google</b>
         <input id="spQ" value="${esc(query)}" style="flex:1;min-width:180px;max-width:420px;padding:7px 14px;border-radius:99px;border:1px solid #cbd5e1"> <button id="spGo" style="padding:7px 14px;border-radius:99px;border:0;background:#2563eb;color:#fff">Search</button>
       </div>`;

  const wHtml = wikiItems.map(item => `
    <div style="margin-bottom:16px;max-width:640px">
      <a href="#" class="wiki-res" data-wiki="${esc(item.title)}" style="color:#1a0dab;font-size:16px;font-weight:bold;text-decoration:underline">${esc(item.title)} — Wikipedia</a>
      <div style="color:#006621;font-size:12px;margin:2px 0">https://en.wikipedia.org/wiki/${encodeURIComponent(item.title.replace(/ /g,"_"))}</div>
      <div style="color:#444;font-size:12.5px;line-height:1.45">${item.snippet}...</div>
    </div>`).join("");

  const iaHtml = iaItems.map(doc => `
    <div style="margin-bottom:16px;max-width:640px">
      <a href="#" class="ia-res" data-url="archive.org/details/${esc(doc.identifier)}" style="color:#1a0dab;font-size:15px;font-weight:bold;text-decoration:underline">${esc(doc.title || doc.identifier)} (${esc(doc.year || yr)})</a>
      <div style="color:#006621;font-size:12px;margin:2px 0">https://archive.org/details/${esc(doc.identifier)}</div>
      <div style="color:#444;font-size:12px">Internet Archive Item</div>
    </div>`).join("");

  const empty = (!wikiItems.length && !iaItems.length) ? `<p style="color:#666">No results found for <b>${esc(query)}</b>.</p>` : "";
  return `<div style="background:#fff;min-height:100%;font-family:Arial,sans-serif">${header}<div style="padding:16px 20px">${empty}${wHtml}${iaHtml}</div></div>`;
}

function renderWikiArticleHTML(title, bodyHtml) {
  const fixed = bodyHtml.replace(/src="\/\//g, 'src="https://');
  return `<!doctype html><html><head><meta charset="utf-8"><base href="https://en.wikipedia.org/wiki/">
    <style>body{font-family:sans-serif;font-size:13.5px;line-height:1.55;color:#202122;margin:0;padding:16px 20px;background:#fff}
    h1{border-bottom:1px solid #a2a9b1;padding-bottom:6px;margin-top:0;font-size:22px}
    img{max-width:100%;height:auto}table.infobox{float:right;margin:0 0 12px 14px;border:1px solid #a2a9b1;background:#f8f9fa;font-size:12px;max-width:260px}
    a{color:#0645ad}.mw-editsection,.reference{display:none}</style></head>
    <body><h1>${esc(title)}</h1>${fixed}
    <script>document.addEventListener("click",e=>{const a=e.target.closest("a");if(!a)return;const h=a.getAttribute("href")||"";if(h.startsWith("/wiki/")&&!h.includes(":")){e.preventDefault();window.parent.postMessage({type:"openWiki",title:decodeURIComponent(h.slice(6)).replace(/_/g," ")},"*");}else if(h.startsWith("http")){a.target="_blank";a.rel="noopener noreferrer";}});<\/script></body></html>`;
}

function getErrorHTML(url, yr, style) {
  if (style === "classic" || style === "xp") {
    return `<!doctype html><html><body style="font-family:Verdana,Arial,sans-serif;padding:28px;color:#000;background:#fff;font-size:12px">
      <h2 style="font-size:16px;margin:0 0 8px">HTTP 404 - File not found</h2>
      <p style="margin:0 0 12px">The page cannot be displayed: <b>${esc(url)}</b></p>
      <hr style="border:0;border-top:1px solid #ccc;margin:14px 0">
      <ul style="padding-left:18px;line-height:1.8"><li>HTTP 404 Not Found (${yr})</li>
      <li><a href="https://web.archive.org/web/${yr}0601000000/${esc(url)}" target="_blank" rel="noopener noreferrer" style="color:#c00">Open Internet Archive ↗</a></li></ul></body></html>`;
  }
  return `<!doctype html><html><body style="font-family:system-ui,sans-serif;padding:36px 24px;color:#334155;background:#f8fafc">
    <div style="max-width:460px;margin:0 auto"><div style="font-size:36px;margin-bottom:10px">📄</div>
      <h2 style="margin:0 0 6px;color:#0f172a;font-size:19px">404 Error — Not Found</h2>
      <p style="font-size:13px;color:#64748b;margin:0 0 16px"><b>${esc(url)}</b> · ERR_NOT_FOUND</p>
      <a href="https://web.archive.org/web/${yr}0601000000/${esc(url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:8px 14px;background:#2563eb;color:#fff;border-radius:6px;text-decoration:none;font-size:12px;font-weight:bold">Open Archive ↗</a>
    </div></body></html>`;
}
