const strip = s => String(s || "").replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").trim();

function decodeDdgUrl(raw) {
  try {
    if (raw.includes("uddg=")) {
      const u = new URL(raw.startsWith("//") ? "https:" + raw : raw);
      return u.searchParams.get("uddg") || raw;
    }
    return raw.startsWith("//") ? "https:" + raw : raw;
  } catch { return raw; }
}

async function ddgSearch(q) {
  const res = await fetch(`https://html.duckduckgo.com/html/?q=${encodeURIComponent(q)}`, {
    headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36", "Accept-Language": "en-US,en;q=0.9" },
    signal: AbortSignal.timeout(4500)
  });
  if (!res.ok) return [];
  const html = await res.text();
  const links = [...html.matchAll(/class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
  const snips = [...html.matchAll(/class="result__snippet"[^>]*>([\s\S]*?)<\/a>/g)];
  return links.slice(0, 8).map((m, i) => ({
    title: strip(m[2]),
    url: decodeDdgUrl(m[1]),
    snippet: strip(snips[i]?.[1] || "")
  })).filter(r => r.title && /^https?:\/\//i.test(r.url));
}

async function wikiAndOfficial(q) {
  const wRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=6&utf8=&format=json&srsearch=${encodeURIComponent(q)}`, { signal: AbortSignal.timeout(4000) });
  if (!wRes.ok) return [];
  const wData = await wRes.json();
  const items = wData.query?.search || [];
  const out = [];

  if (items[0]) {
    try {
      const pRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&titles=${encodeURIComponent(items[0].title)}&prop=pageprops&format=json`, { signal: AbortSignal.timeout(2500) });
      const pData = await pRes.json();
      const page = Object.values(pData.query?.pages || {})[0];
      const qid = page?.pageprops?.wikibase_item;
      if (qid) {
        const wd = await fetch(`https://www.wikidata.org/wiki/Special:EntityData/${qid}.json`, { signal: AbortSignal.timeout(2500) }).then(r => r.json());
        const official = wd.entities?.[qid]?.claims?.P856?.[0]?.mainsnak?.datavalue?.value;
        if (official) out.push({ title: `${items[0].title} — Official Site`, url: official, snippet: strip(items[0].snippet) });
      }
    } catch {}
  }

  items.forEach(it => out.push({
    title: `${it.title} — Wikipedia`,
    url: `https://en.wikipedia.org/wiki/${encodeURIComponent(it.title.replace(/ /g, "_"))}`,
    snippet: strip(it.snippet),
    wikiTitle: it.title
  }));
  return out;
}

module.exports = async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.status(400).json({ results: [] });

  const [ddg, wiki] = await Promise.allSettled([ddgSearch(q), wikiAndOfficial(q)]);
  const dItems = ddg.status === "fulfilled" ? ddg.value : [];
  const wItems = wiki.status === "fulfilled" ? wiki.value : [];

  const seen = new Set(), merged = [];
  for (const r of [...dItems, ...wItems]) {
    const key = r.url.replace(/\/+$/, "").toLowerCase();
    if (!seen.has(key)) { seen.add(key); merged.push(r); }
  }
  res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
  res.status(200).json({ query: q, results: merged.slice(0, 10) });
};
