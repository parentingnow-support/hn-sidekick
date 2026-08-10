# HN Sidekick

[![Tip on Gumroad · ~$5](docs/gumroad-tip-banner.png)](https://parentingnow.gumroad.com/l/tip)

Chrome **side panel**: while you read a page, see its [Hacker News](https://news.ycombinator.com) discussion beside it — no Tampermonkey.

![Demo: HN thread in the side panel](docs/demo.png)

**Phase 1:** active tab URL → Algolia HN lookup → title + top ~5 comments.  
Funnel / Show HN draft: [`docs/FUNNEL.md`](docs/FUNNEL.md) · CWS: [`docs/CWS.md`](docs/CWS.md) · Privacy: [`docs/privacy.md`](docs/privacy.md)

## Try in ~30 seconds

1. Clone this repo (or [download ZIP](https://github.com/parentingnow-support/hn-sidekick/archive/refs/heads/main.zip) and unzip).
2. Open `chrome://extensions` → enable **Developer mode**.
3. **Load unpacked** → select this folder (the one with `manifest.json`).
4. Open [example.com](https://example.com) (or any HN-discussed article).
5. Click the **HN Sidekick** toolbar icon → side panel shows the thread + top comments.

Also works on `https://news.ycombinator.com/item?id=…` pages.

```bash
git clone https://github.com/parentingnow-support/hn-sidekick.git
cd hn-sidekick
# then Load unpacked → this directory
```

Optional check (no Chrome): `node scripts/selfcheck.mjs`

## What you get

- Best-matching HN story for the current URL  
- Points, comment count, link to the thread  
- Top 5 top-level comments (plain text)

## Not yet

Nested replies · multi-match picker · Chrome Web Store listing (in progress) · Pro / donation CTA

## Layout

| Path | Role |
|------|------|
| `manifest.json` | MV3 + `sidePanel` |
| `background.js` | Open panel on action click |
| `sidepanel.html` / `.css` / `.js` | Panel UI |
| `src/hn.js` | Algolia lookup helpers |
| `icons/` | Toolbar icons |

## Develop

```bash
node scripts/selfcheck.mjs
node scripts/test_phase1.mjs
```

Public repo: [parentingnow-support/hn-sidekick](https://github.com/parentingnow-support/hn-sidekick)

**Metric:** ~10 people who actually used it on a real page — not install count.
