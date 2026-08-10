# HN Sidekick — agent notes

- **Product:** Chrome MV3 side panel — HN discussion for the active page URL.
- **Repo:** local → `parentingnow-support/hn-sidekick` (public). Old private: `codingwalks/hn-sidekick`.
- **Push auth:** local `.env` — `PARENTINGNOW_GH_TOKEN` (public push), `CODINGWALKS_GH_TOKEN` (legacy), `GH_TOKEN` defaults to parentingnow. Never commit.
- **Tips:** GitHub Sponsors → `parentingnow-support` (`.github/FUNDING.yml`). Listing must be published for tip URL to work.
- **Phase 1 done:** `src/hn.js` Algolia lookup + top 5 comments in side panel.
- **Funnel:** `docs/FUNNEL.md` — Show HN / GitHub / CWS; metric = ~10 real users.
- **Do not** mix with miracle/cion/useulcho trading bots.
- Self-check: `node scripts/selfcheck.mjs`
