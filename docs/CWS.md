# Chrome Web Store — listing draft

Submit at [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole).  
One-time **$5** developer registration (Google account).

## Package

```bash
# from repo root — extension files only
rm -rf dist && mkdir -p dist/unpacked
cp manifest.json background.js sidepanel.html sidepanel.css sidepanel.js dist/unpacked/
cp -R src icons dist/unpacked/
(cd dist/unpacked && zip -r ../hn-sidekick-cws.zip .)
```

Upload **`dist/hn-sidekick-cws.zip`**.

## Store listing (English)

**Name:** HN Sidekick  

**Short description (≤132 chars):**
```
See the Hacker News discussion for the page you are reading — in a Chrome side panel.
```

**Detailed description:**
```
HN Sidekick shows the Hacker News thread for the current tab in Chrome’s side panel.

• Open any article URL that was submitted on HN — or an HN item page
• See the story title, points, and top-level comments beside what you’re reading
• No Tampermonkey / userscript setup

How to use:
1. Click the HN Sidekick icon to open the side panel
2. Browse a normal web page (or an HN item)
3. The panel looks up the matching discussion via the public Algolia HN Search API

Phase 1 shows the best-matching story and up to 5 top-level comments (plain text).

Privacy: the extension reads the active tab URL only to query HN/Algolia. No accounts, no analytics SDK, no sale of data.
```

**Category:** News (or Productivity)  
**Language:** English  
**Screenshots:** `docs/cws-screenshot-1280x800.png` (also `docs/demo.png`)  
**Store icon:** `icons/icon128.png`  
**Official URL / homepage:** `https://github.com/parentingnow-support/hn-sidekick`  
**Privacy policy URL:** `https://github.com/parentingnow-support/hn-sidekick/blob/main/docs/privacy.md`

## Privacy (dashboard)

- **Single purpose:** Show HN discussion for the active page URL in a side panel.
- **Host permissions:** `news.ycombinator.com`, `hn.algolia.com` — fetch story/comment data only.
- **tabs:** read active tab URL for lookup.
- **storage:** reserved; unused for personal data in Phase 1.
- **No** remote code, **no** user data collection for ads/resale.
- Justification: URL is sent to Algolia HN Search / Items API to resolve the thread. Full text: [`docs/privacy.md`](privacy.md).

## Submit checklist (dashboard)

1. Pay $5 developer fee if first time  
2. **New item** → Upload zip  
3. Fill Store listing (name, short, detailed, screenshot, icon)  
4. Privacy practices + policy URL  
5. Distribution: Public  
6. **Submit for review**

## After submit

- Paste the store URL into README + Show HN comment when approved.
- Show HN can ship **before** approval (unpacked install).
