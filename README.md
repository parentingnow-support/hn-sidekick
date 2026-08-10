# HN Sidekick

Chrome **side panel** extension: while you read a page, see its [Hacker News](https://news.ycombinator.com) discussion beside it.

App School GO-MVP · local: `/data/vibe-coding/hn-sidekick` · remote: https://github.com/codingwalks/hn-sidekick

## Status

**Phase 1:** Active tab URL → Algolia HN lookup → side panel shows title + top ~5 comments.  
Funnel: [`docs/FUNNEL.md`](docs/FUNNEL.md).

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

- Resolve current page URL → HN item (Algolia) ✅ Phase 1
- Side panel: title + top ~5 comments ✅ Phase 1
- First metric: real use by ~10 people (not install count) — see funnel checklist

```bash
node scripts/selfcheck.mjs
```
