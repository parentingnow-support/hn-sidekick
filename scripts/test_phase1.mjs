#!/usr/bin/env node
/**
 * Phase 1 integration test — same path as sidepanel.js (no Chrome UI).
 * Fail loud if lookup/comments break.
 */
import {
  fetchItem,
  htmlToText,
  parseHnItemId,
  searchStoryByUrl,
  storyHnUrl,
  topComments,
} from "../src/hn.js";

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function caseArticleUrl() {
  const url = "https://example.com";
  const story = await searchStoryByUrl(url);
  assert(story?.objectID, "example.com should resolve to an HN story");
  const item = await fetchItem(story.objectID);
  assert(item, "fetchItem");
  const comments = topComments(item, 5);
  assert(comments.length >= 1, "expected ≥1 top-level comment");
  assert(comments.length <= 5, "max 5 comments");
  for (const c of comments) {
    assert(c.author, "comment author");
    assert(htmlToText(c.text).length > 0, "comment text");
  }
  assert(storyHnUrl(story.objectID).includes(story.objectID), "hn url");
  return {
    name: "article URL → story + comments",
    id: story.objectID,
    title: story.title,
    points: story.points,
    comments: comments.length,
    sample: htmlToText(comments[0].text).slice(0, 80),
  };
}

async function caseHnItemPage() {
  const url = "https://news.ycombinator.com/item?id=49090607";
  assert(parseHnItemId(url) === "49090607", "parse id");
  const story = await searchStoryByUrl(url);
  assert(story?.objectID === "49090607", `expected 49090607 got ${story?.objectID}`);
  const item = await fetchItem(story.objectID);
  const comments = topComments(item, 5);
  assert(comments.length === 5, `expected 5 comments got ${comments.length}`);
  return {
    name: "HN item page → same id + 5 comments",
    id: story.objectID,
    title: (story.title || item.title || "").slice(0, 60),
    comments: comments.length,
  };
}

async function caseNoHit() {
  const url = `https://hn-sidekick-no-such-host-${Date.now()}.invalid/page`;
  const story = await searchStoryByUrl(url);
  assert(story === null, "expected null for nonsense URL");
  return { name: "unknown URL → null", ok: true };
}

async function caseChromeUrlSkip() {
  // sidepanel skips these; helpers should not crash
  for (const url of ["chrome://extensions", "about:blank"]) {
    try {
      await searchStoryByUrl(url);
    } catch {
      /* invalid URL candidates empty → null path */
    }
  }
  const story = await searchStoryByUrl("chrome://extensions");
  // urlCandidates returns [] for non-http → search returns null
  assert(story === null, "chrome:// should not match a story");
  return { name: "chrome:// → null", ok: true };
}

const results = [];
for (const fn of [caseArticleUrl, caseHnItemPage, caseNoHit, caseChromeUrlSkip]) {
  const r = await fn();
  results.push(r);
  console.log("PASS", r);
}
console.log("ok phase1 integration", results.length, "cases");
