module.exports = async (req, res) => {
  const raw = String(req.query.url || "").trim();
  if (!/^https?:\/\//i.test(raw)) return res.status(400).json({ error: "Invalid URL" });

  let finalUrl = raw, ogUrl = "";
  try {
    const r = await fetch(raw, {
      method: "GET",
      redirect: "follow",
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36" },
      signal: AbortSignal.timeout(5000)
    });
    finalUrl = r.url || raw;
    const html = await r.text();
    ogUrl = html.match(/<meta[^>]+property=["']og:url["'][^>]+content=["']([^"']+)/i)?.[1] || "";
  } catch {}

  const best = (ogUrl && !ogUrl.includes("/share/")) ? ogUrl : finalUrl;
  const tiktokId = best.match(/\/video\/(\d+)/)?.[1] || raw.match(/\/video\/(\d+)/)?.[1] || "";
  const igMatch = best.match(/instagram\.com\/(?:p|reel|tv)\/([^/?#]+)/i);
  const ytMatch = best.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([^?&#/]+)/i);

  res.setHeader("Cache-Control", "s-maxage=3600");
  res.status(200).json({
    original: raw,
    resolvedUrl: best,
    tiktokId,
    igCode: igMatch?.[1] || "",
    ytId: ytMatch?.[1] || ""
  });
};
