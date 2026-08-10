/**
 * Side panel — Phase 1: active tab URL → HN story + top 5 comments.
 */
import {
  fetchItem,
  htmlToText,
  searchStoryByUrl,
  storyHnUrl,
  topComments,
} from "./src/hn.js";

const el = {
  statusMsg: () => document.getElementById("statusMsg"),
  pageUrl: () => document.getElementById("pageUrl"),
  thread: () => document.getElementById("thread"),
  title: () => document.getElementById("threadTitle"),
  link: () => document.getElementById("threadLink"),
  stats: () => document.getElementById("threadStats"),
  comments: () => document.getElementById("comments"),
};

let seq = 0;
let debounceTimer = 0;

async function activeTabUrl() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs[0]?.url || "";
}

function setStatus(msg) {
  el.statusMsg().textContent = msg;
}

function hideThread() {
  el.thread().classList.add("hidden");
  el.comments().replaceChildren();
}

function renderStory(story, comments) {
  const id = story.objectID;
  el.title().textContent = story.title || `HN ${id}`;
  el.link().href = storyHnUrl(id);
  const pts = story.points ?? "—";
  const n = story.num_comments ?? comments.length;
  el.stats().textContent = `${pts} points · ${n} comments · by ${story.author || "?"}`;

  const list = el.comments();
  list.replaceChildren();
  if (!comments.length) {
    const li = document.createElement("li");
    li.className = "muted";
    li.textContent = "No top-level comments yet.";
    list.appendChild(li);
  } else {
    for (const c of comments) {
      const li = document.createElement("li");
      const by = document.createElement("p");
      by.className = "by";
      const a = document.createElement("a");
      a.href = storyHnUrl(c.id);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = c.author;
      by.append(a, document.createTextNode(" · open on HN"));
      const body = document.createElement("p");
      body.className = "body";
      body.textContent = htmlToText(c.text);
      li.append(by, body);
      list.appendChild(li);
    }
  }
  el.thread().classList.remove("hidden");
}

async function refresh() {
  const my = ++seq;
  const url = await activeTabUrl();
  el.pageUrl().textContent = url || "(no active tab)";
  hideThread();

  if (!url || url.startsWith("chrome://") || url.startsWith("chrome-extension://") || url.startsWith("about:")) {
    setStatus("Open a normal web page (or an HN item) to look up discussion.");
    return;
  }

  setStatus("Looking up on HN…");
  try {
    const story = await searchStoryByUrl(url);
    if (my !== seq) return;
    if (!story) {
      setStatus("No HN discussion found for this URL.");
      return;
    }
    const item = await fetchItem(story.objectID);
    if (my !== seq) return;
    const comments = topComments(item || {}, 5);
    if (item?.title) story.title = item.title;
    if (item?.points != null) story.points = item.points;
    if (item?.author) story.author = item.author;
    setStatus("Found discussion.");
    renderStory(story, comments);
  } catch (err) {
    if (my !== seq) return;
    console.error(err);
    setStatus(`Lookup failed: ${err?.message || err}`);
  }
}

function scheduleRefresh() {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => refresh(), 200);
}

refresh();
chrome.tabs.onActivated.addListener(() => scheduleRefresh());
chrome.tabs.onUpdated.addListener((_id, info) => {
  if (info.url || info.status === "complete") scheduleRefresh();
});
