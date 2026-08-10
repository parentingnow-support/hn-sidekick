/**
 * Side panel UI — shows active tab URL for now.
 * Next: resolve HN item by URL (Algolia) → render top comments.
 */

async function activeTabUrl() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs[0]?.url || "";
}

async function refresh() {
  const el = document.getElementById("pageUrl");
  el.textContent = (await activeTabUrl()) || "(no active tab)";
}

refresh();
chrome.tabs.onActivated.addListener(() => refresh());
chrome.tabs.onUpdated.addListener((_id, info) => {
  if (info.url || info.status === "complete") refresh();
});
