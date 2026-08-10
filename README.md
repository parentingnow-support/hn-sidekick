# HN Sidekick

Chrome **side panel** extension: while you read a page, see its [Hacker News](https://news.ycombinator.com) discussion beside it.

App School GO-MVP · local: `/data/vibe-coding/hn-sidekick` · remote: https://github.com/codingwalks/hn-sidekick

## Status

Scaffold only (MV3). Toolbar icon opens the side panel and shows the active tab URL. HN lookup / top comments = next step.

## Load unpacked (Chrome)

1. Open `chrome://extensions`
2. Enable **Developer mode**
3. **Load unpacked** → this repo root (folder with `manifest.json`)

## Layout

| Path | Role |
|------|------|
| `manifest.json` | MV3 + `sidePanel` |
| `background.js` | Open panel on action click |
| `sidepanel.html` / `.css` / `.js` | Panel UI |
| `icons/` | Toolbar icons |

## Auth / push

Use host `VIBE_CODING_GH_TOKEN` (assist-bot `.env`). Do not commit tokens.

```bash
cd /data/vibe-coding/hn-sidekick
# develop, then commit/push when ready
```

## MVP goal (from App School)

- Resolve current page URL → HN item (Algolia)
- Side panel: title + top ~5 comments
- First metric: real use by ~10 people (not install count)
