# HN Sidekick — agent notes

- **Product:** Chrome MV3 side panel — HN discussion for the active page URL.
- **Repo:** local → `parentingnow-support/hn-sidekick` (public). Old private: `codingwalks/hn-sidekick`.
- **Push auth:** local `.env` — `PARENTINGNOW_GH_TOKEN` (public push), `CODINGWALKS_GH_TOKEN` (legacy), `GH_TOKEN` defaults to parentingnow. Never commit.
- **Commit identity (required):** author/committer **only** `parentingnow <315293947+parentingnow-support@users.noreply.github.com>`. Never `wai-khkim`, `codingwalks`, `cursoragent`, or personal emails. Also never leave `Co-authored-by: Cursor <cursoragent@cursor.com>` in the message (GitHub treats it as a contributor). Hooks: `.githooks/pre-commit` + `.githooks/commit-msg`.
- **Tips:** Gumroad `$5` → https://parentingnow.gumroad.com/l/tip (`.github/FUNDING.yml`). KR bank payout via Gumroad; not BMC/GitHub Sponsors.
- **Phase 1 done:** `src/hn.js` Algolia lookup + top 5 comments in side panel.
- **Funnel:** `docs/FUNNEL.md` — Show HN / GitHub / CWS; metric = ~10 real users.
- **Do not** mix with miracle/cion/useulcho trading bots.
- Self-check: `node scripts/selfcheck.mjs`
