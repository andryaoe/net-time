module.exports = async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.status(400).json({ error: "Missing query" });
  try {
    const r = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(q)}&media=music&entity=song&limit=1`, {
      signal: AbortSignal.timeout(4500)
    });
    const data = await r.json();
    const t = data?.results?.[0];
    if (!t || !t.previewUrl) return res.status(404).json({ error: "Not found" });
    res.setHeader("Cache-Control", "s-maxage=86400, stale-while-revalidate=604800");
    res.status(200).json({
      title: t.trackName,
      artist: t.artistName,
      artwork: t.artworkUrl100,
      previewUrl: t.previewUrl,
      externalUrl: t.trackViewUrl
    });
  } catch {
    res.status(500).json({ error: "Music lookup failed" });
  }
};
