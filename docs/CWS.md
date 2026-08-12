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
**Screenshots:** `docs/cws-screenshot-1280x800.jpg` (also `.png` / `docs/demo.png`)  
**Store icon (128×128):** `docs/cws-store-icon-128.png` (Desktop copy: `~/Desktop/hn-sidekick-cws-icon128.png`)  
**Official URL / homepage:** `https://github.com/parentingnow-support/hn-sidekick`  
**Support URL:** `https://github.com/parentingnow-support/hn-sidekick/issues`  
**Privacy policy URL:** `https://github.com/parentingnow-support/hn-sidekick/blob/main/docs/privacy.md`

## Privacy (dashboard) — paste this

After uploading `0.2.1`, **storage must not appear**. If it still has a justification box, the old zip is loaded.

- **Single purpose:** Show the Hacker News discussion for the active tab URL in Chrome’s side panel (story title, points, and top-level comments).
- **sidePanel:** Displays the HN story and top comments in Chrome’s side panel next to the page the user is reading.
- **tabs:** Reads the active tab URL only to look up the matching HN discussion via the public Algolia HN API.
- **Host permissions (`hn.algolia.com` only):** Fetches HN story and comment data only from hn.algolia.com (public HN Search/Items API) for the active tab URL. No other hosts.
- **Remote code:** No.
- **Privacy policy URL:** `https://github.com/parentingnow-support/hn-sidekick/blob/main/docs/privacy.md`
- **Data disclosure:** Web history (active tab URL sent to Algolia for lookup). Certifications: no sale / purpose-limited / no credit use.

Do **not** mention future features. Do **not** justify `news.ycombinator.com` — it is not requested.

## Submit checklist (dashboard)

1. Pay $5 developer fee if first time  
2. **New item** → Upload zip  
3. Fill Store listing (name, short, detailed, screenshot, **store icon**)  
4. Privacy practices + policy URL  
5. Distribution: Public  
6. **Submit for review**

### Submitted

Item ID `pchnngacgmijdologgbhbofnphdigplb`, publisher burots.

**2026-08-12:** rejected — unused `storage` (Purple Potassium). Removed `storage` and unused `news.ycombinator.com` host permission; bump to `0.2.1` and resubmit. Do not appeal.

When approved, paste the CWS URL into README + Show HN.

## After submit

- Paste the store URL into README + Show HN comment when approved.
- Show HN can ship **before** approval (unpacked install).
