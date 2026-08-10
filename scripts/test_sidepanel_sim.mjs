#!/usr/bin/env node
/**
 * Simulate sidepanel refresh() with a fake chrome.tabs + DOM-less render check.
 */
import {
  fetchItem,
  htmlToText,
  searchStoryByUrl,
  storyHnUrl,
  topComments,
} from "../src/hn.js";

async function simulatePanel(pageUrl) {
  if (
    !pageUrl ||
    pageUrl.startsWith("chrome://") ||
    pageUrl.startsWith("chrome-extension://") ||
    pageUrl.startsWith("about:")
  ) {
    return { status: "skip", pageUrl };
  }
  const story = await searchStoryByUrl(pageUrl);
  if (!story) return { status: "empty", pageUrl };
  const item = await fetchItem(story.objectID);
  const comments = topComments(item || {}, 5).map((c) => ({
    author: c.author,
    text: htmlToText(c.text).slice(0, 100),
    href: storyHnUrl(c.id),
  }));
  return {
    status: "found",
    pageUrl,
    title: story.title,
    hn: storyHnUrl(story.objectID),
    points: story.points,
    comments,
  };
}

const pages = [
  "https://example.com",
  "https://news.ycombinator.com/item?id=49090607",
  "chrome://extensions",
  "https://this-domain-should-not-exist-hn-sidekick-test.invalid/",
];

for (const p of pages) {
  const r = await simulatePanel(p);
  console.log(JSON.stringify(r, null, 2));
  if (p.startsWith("https://example.com") && r.status !== "found") process.exit(1);
  if (p.includes("item?id=49090607") && (r.status !== "found" || r.comments.length < 1))
    process.exit(1);
  if (p.startsWith("chrome://") && r.status !== "skip") process.exit(1);
  if (p.includes("invalid") && r.status !== "empty") process.exit(1);
}
console.log("ok sidepanel-sim");
