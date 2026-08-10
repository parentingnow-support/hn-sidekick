# HN Sidekick — agent notes

- **Product:** Chrome MV3 side panel — HN discussion for the active page URL.
- **Repo:** local → `parentingnow-support/hn-sidekick` (public). Old private: `codingwalks/hn-sidekick`.
- **Push auth:** `GH_TOKEN` in local `.env` (parentingnow-support PAT; never commit). Copy from `.env.example`.
- **Tips:** GitHub Sponsors → `parentingnow-support` (`.github/FUNDING.yml`).
- **Phase 1 done:** `src/hn.js` Algolia lookup + top 5 comments in side panel.
- **Funnel:** `docs/FUNNEL.md` — Show HN / GitHub / CWS; metric = ~10 real users.
- **Do not** mix with miracle/cion/useulcho trading bots.
- Self-check: `node scripts/selfcheck.mjs`
