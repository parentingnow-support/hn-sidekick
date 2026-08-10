#!/usr/bin/env node
/** Minimal self-check for src/hn.js (no Chrome). */
import {
  htmlToText,
  parseHnItemId,
  pickBestHit,
  topComments,
  urlCandidates,
} from "../src/hn.js";

const id = parseHnItemId("https://news.ycombinator.com/item?id=49090607");
if (id !== "49090607") throw new Error(`parseHnItemId ${id}`);

const cands = urlCandidates("https://www.example.com/path?q=1#x");
if (!cands.some((u) => u.includes("example.com/path"))) throw new Error("urlCandidates");

const best = pickBestHit(
  [
    { objectID: "1", url: "https://other.com", points: 999, num_comments: 1 },
    { objectID: "2", url: "https://example.com/path", points: 10, num_comments: 5 },
  ],
  "https://example.com/path",
);
if (best?.objectID !== "2") throw new Error(`pickBestHit ${best?.objectID}`);

const comments = topComments(
  {
    children: [
      { id: 1, type: "comment", author: "a", text: "<p>hi</p>" },
      { id: 2, type: "comment", author: "b", text: "" },
      { id: 3, type: "comment", author: "c", text: "yo" },
    ],
  },
  5,
);
if (comments.length !== 2 || comments[0].author !== "a") throw new Error("topComments");

if (htmlToText("<p>a&amp;b</p>") !== "a&b") throw new Error(`htmlToText`);

// live Algolia smoke (network)
const q = encodeURIComponent("https://example.com");
const res = await fetch(
  `https://hn.algolia.com/api/v1/search?query=${q}&restrictSearchableAttributes=url&tags=story&hitsPerPage=3`,
);
if (!res.ok) throw new Error(`algolia ${res.status}`);
const data = await res.json();
if (!Array.isArray(data.hits)) throw new Error("algolia hits");

console.log("ok hn-sidekick selfcheck");
