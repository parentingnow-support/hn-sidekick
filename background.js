/**
 * HN Sidekick — service worker (MV3)
 * Opens the side panel when the toolbar icon is clicked.
 * Lookup / rendering logic comes later (GO-MVP scaffold only).
 */

chrome.runtime.onInstalled.addListener(() => {
  if (chrome.sidePanel?.setPanelBehavior) {
    chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true }).catch(() => {});
  }
});

chrome.action.onClicked.addListener(async (tab) => {
  if (!tab?.id || !chrome.sidePanel?.open) return;
  try {
    await chrome.sidePanel.open({ tabId: tab.id });
  } catch (_) {
    /* panel may already be open */
  }
});
