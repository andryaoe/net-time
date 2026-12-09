const PRIVATE_HOST = /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|0\.0\.0\.0|\[::1\])/i;

function cardHTML(url, title, desc, note) {
  const esc = s => String(s || "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  return `<!doctype html><html><body style="font-family:system-ui,sans-serif;background:#f8fafc;color:#1e293b;padding:28px">
    <div style="max-width:520px;margin:20px auto;background:#fff;border:1px solid #cbd5e1;border-radius:12px;padding:22px;box-shadow:0 4px 14px #0001">
      <div style="font-size:11px;color:#64748b;word-break:break-all">${esc(url)}</div>
      <h2 style="margin:6px 0 8px;color:#0f172a">${esc(title || url)}</h2>
      <p style="font-size:13.5px;line-height:1.5;color:#475569">${esc(desc || note)}</p>
      <a href="${esc(url)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:10px;padding:10px 16px;background:#2563eb;color:#fff;border-radius:8px;text-decoration:none;font-weight:bold;font-size:13px">Open Live Website ↗</a>
    </div></body></html>`;
}

module.exports = async (req, res) => {
  const rawUrl = String(req.query.url || "").trim();
  const yr = Number(req.query.year || 2026);
  let parsed;
  try { parsed = new URL(rawUrl); } catch { return res.status(400).send("Invalid URL"); }
  if (!/^https?:$/.test(parsed.protocol) || PRIVATE_HOST.test(parsed.hostname)) return res.status(403).send("Forbidden");

  let target = parsed.href;
  if (yr < 2025) {
    try {
      const av = await fetch(`https://archive.org/wayback/available?url=${encodeURIComponent(parsed.href)}&timestamp=${yr}0601000000`, { signal: AbortSignal.timeout(2600) }).then(r => r.json());
      if (av?.archived_snapshots?.closest?.available) {
        const c = av.archived_snapshots.closest;
        target = `https://web.archive.org/web/${c.timestamp}id_/${parsed.href}`;
      }
    } catch {}
  }

  try {
    const r = await fetch(target, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36", "Accept": "text/html,application/xhtml+xml" },
      redirect: "follow",
      signal: AbortSignal.timeout(6500)
    });

    const html = await r.text();
    const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1]?.trim();
    const desc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)/i)?.[1];

    if (r.status >= 400 && r.status !== 404) {
      return res.status(200).setHeader("Content-Type", "text/html; charset=utf-8").send(cardHTML(parsed.href, title || parsed.hostname, desc, "This website requires direct browser access."));
    }
    if (r.status === 404) return res.status(404).send("404 Not Found");

    const baseHref = r.url || target;
    let cleaned = html
      .replace(/<meta[^>]+http-equiv=["']?(Content-Security-Policy|X-Frame-Options)["']?[^>]*>/gi, "")
      .replace(/<head([^>]*)>/i, `<head$1><base href="${baseHref}">`);

    const bridge = `<script>document.addEventListener("click",function(e){var a=e.target.closest("a");if(!a||!a.href)return;if(a.href.startsWith("http")){e.preventDefault();window.parent.postMessage({type:"openUrl",url:a.href},"*");}});<\/script>`;
    cleaned = cleaned.includes("</body>") ? cleaned.replace("</body>", bridge + "</body>") : cleaned + bridge;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.status(200).send(cleaned);
  } catch {
    res.status(200).setHeader("Content-Type", "text/html; charset=utf-8").send(cardHTML(parsed.href, parsed.hostname, "", "Site could not be embedded directly. Open in a real browser tab below."));
  }
};
