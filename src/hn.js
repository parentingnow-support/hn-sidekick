/**
 * HN lookup helpers (no Chrome APIs).
 * Algolia HN Search + Items API.
 */

const ALGOLIA_SEARCH = "https://hn.algolia.com/api/v1/search";
const ALGOLIA_ITEM = "https://hn.algolia.com/api/v1/items";

/** @param {string} url */
export function parseHnItemId(url) {
  try {
    const u = new URL(url);
    if (!/(^|\.)news\.ycombinator\.com$/i.test(u.hostname)) return null;
    if (!u.pathname.startsWith("/item")) return null;
    const id = u.searchParams.get("id");
    return id && /^\d+$/.test(id) ? id : null;
  } catch {
    return null;
  }
}

/** @param {string} raw */
export function urlCandidates(raw) {
  const out = [];
  const seen = new Set();
  const push = (s) => {
    if (!s || seen.has(s)) return;
    seen.add(s);
    out.push(s);
  };
  let u;
  try {
    u = new URL(raw);
  } catch {
    return out;
  }
  if (!/^https?:$/i.test(u.protocol)) return out;

  push(u.href);
  u.hash = "";
  push(u.href);
  if (u.href.endsWith("/")) push(u.href.replace(/\/$/, ""));
  else push(u.href + "/");

  const noQuery = new URL(u.href);
  noQuery.search = "";
  noQuery.hash = "";
  push(noQuery.href);
  if (noQuery.href.endsWith("/")) push(noQuery.href.replace(/\/$/, ""));
  else push(noQuery.href + "/");

  if (noQuery.hostname.startsWith("www.")) {
    const bare = new URL(noQuery.href);
    bare.hostname = bare.hostname.slice(4);
    push(bare.href);
    push(bare.href.replace(/\/$/, ""));
  }
  return out;
}

/**
 * @param {Array<{objectID?: string, points?: number, num_comments?: number, url?: string, title?: string}>} hits
 * @param {string} pageUrl
 */
export function pickBestHit(hits, pageUrl) {
  if (!hits?.length) return null;
  const candidates = urlCandidates(pageUrl);
  const norm = (s) => {
    try {
      const x = new URL(s);
      x.hash = "";
      let h = x.href.replace(/\/$/, "");
      return h.toLowerCase();
    } catch {
      return (s || "").toLowerCase();
    }
  };
  const wanted = new Set(candidates.map(norm));
  const scored = hits.map((h) => {
    const hu = norm(h.url || "");
    let match = 0;
    if (wanted.has(hu)) match = 3;
    else if ([...wanted].some((w) => hu === w || hu.startsWith(w + "?") || w.startsWith(hu))) match = 2;
    else if (
      (() => {
        try {
          const host = new URL(pageUrl).hostname.replace(/^www\./, "").toLowerCase();
          return host && hu.includes(host);
        } catch {
          return false;
        }
      })()
    )
      match = 1;
    return { hit: h, match, points: h.points || 0, comments: h.num_comments || 0 };
  });
  scored.sort((a, b) => b.match - a.match || b.points - a.points || b.comments - a.comments);
  return scored[0]?.hit || null;
}

/** @param {string} pageUrl */
export async function searchStoryByUrl(pageUrl) {
  const id = parseHnItemId(pageUrl);
  if (id) {
    const item = await fetchItem(id);
    return item
      ? {
          objectID: String(item.id),
          title: item.title || `Item ${item.id}`,
          points: item.points || 0,
          num_comments: item.num_comments ?? countCommentNodes(item),
          url: item.url || pageUrl,
          author: item.author,
        }
      : null;
  }

  for (const q of urlCandidates(pageUrl)) {
    const params = new URLSearchParams({
      query: q,
      restrictSearchableAttributes: "url",
      tags: "story",
      hitsPerPage: "8",
    });
    const res = await fetch(`${ALGOLIA_SEARCH}?${params}`);
    if (!res.ok) throw new Error(`Algolia search HTTP ${res.status}`);
    const data = await res.json();
    const best = pickBestHit(data.hits || [], pageUrl);
    if (best) return best;
  }
  return null;
}

/** @param {string|number} id */
export async function fetchItem(id) {
  const res = await fetch(`${ALGOLIA_ITEM}/${id}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Algolia item HTTP ${res.status}`);
  return res.json();
}

function countCommentNodes(node, n = 0) {
  if (!node?.children?.length) return n;
  for (const c of node.children) {
    if (c.type === "comment" || c.text != null) n += 1;
    n = countCommentNodes(c, n);
  }
  return n;
}

/**
 * Top-level comments only, max `limit`, skip empty/dead.
 * @param {any} item
 * @param {number} [limit]
 */
export function topComments(item, limit = 5) {
  const kids = item?.children || [];
  const out = [];
  for (const c of kids) {
    if (out.length >= limit) break;
    if (c.type && c.type !== "comment") continue;
    const text = (c.text || "").trim();
    if (!text) continue;
    out.push({
      id: c.id,
      author: c.author || "unknown",
      text,
      created_at: c.created_at,
    });
  }
  return out;
}

/** Strip HTML to plain text for safe display. */
export function htmlToText(html) {
  // Node selfcheck path: no DOM
  if (typeof document === "undefined") {
    return String(html || "")
      .replace(/<\s*br\s*\/?>/gi, "\n")
      .replace(/<\s*p\s*>/gi, "")
      .replace(/<\s*\/\s*p\s*>/gi, "\n")
      .replace(/<[^>]+>/g, "")
      .replace(/&amp;/g, "&")
      .replace(/&lt;/g, "<")
      .replace(/&gt;/g, ">")
      .replace(/&quot;/g, '"')
      .replace(/&#x27;/g, "'")
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, " ")
      .trim();
  }
  const d = document.createElement("div");
  d.innerHTML = html || "";
  return (d.textContent || "").trim();
}

export function storyHnUrl(objectID) {
  return `https://news.ycombinator.com/item?id=${objectID}`;
}
