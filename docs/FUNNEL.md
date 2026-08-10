# Funnel — HN Sidekick

```
인지 → 설치 → 첫 가치 1회 → 재사용 → (선택) 공유/후원 → (나중) Pro
```

| 단계 | 채널 / 액션 |
|------|-------------|
| 인지 | Show HN · HN/관련 스레드 답글 · CWS 검색 |
| 설치 | GitHub(README) 또는 Chrome Web Store |
| 첫 가치 | 기사 열고 패널 → HN 제목 + 댓글 ~5개 |
| 재사용 | URL로 토론 재조회 (배지 등은 나중) |
| 공유 | Show HN 업데이트 · star/issue · donation |
| 나중 | Pro 일회성 (실사용 ~10명 이후) |

**지표:** 실제 사용 ~10명 (설치 수 아님).  
**포지션:** Tampermonkey 없이 Side Panel로 쓰는 Chrome 확장.

## Checklist

### Before Show HN
- [x] Phase 1: URL → HN story + top ~5 comments works unpacked
- [x] README: 30초로 써보기 (Load unpacked) — root `README.md`
- [x] 데모 스크린샷 — [`docs/demo.png`](demo.png)
- [x] Automated smoke: `node scripts/selfcheck.mjs` + `test_phase1.mjs` + `test_sidepanel_sim.mjs` (PASS)
- [x] Human friend-smoke **skipped** — 타깃이 HN 사용자라 지인 풀과 안 맞음. 실사용 검증은 **Show HN = smoke**

### Launch week (다음 할 일)
- [x] Show HN 제목/본문 **최종 다듬기** (아래 *final*)
- [ ] **A.** CWS 제출 — 개발자 등록($5) 완료 · 항목 zip 업로드/리스팅 진행 중 ([`docs/CWS.md`](CWS.md))
- [x] 계정: **비판매자**로 설정 (CWS 유료 판매 안 함 → 결제 프로필 인증 대기 불필요). 공개 전 **연락처 이메일 + 주소** 필요
- [ ] **B.** Show HN 게시 (아래 초안) — *이게 사람 스모크* · **먼저 `main`에 push** (demo/privacy URL)
- [x] GitHub README = 설치 랜딩
- [ ] Show HN 날짜 (평일 미 동부 오전 권장)

### After Show HN
- [ ] “썼다 / 설치했다 / 안 됐다” 댓글·DM **10명분** 추적 (지인 아님 — HN 응답)
- [ ] 막히는 UX 1개만 고치기
- [ ] donation 링크 (Buy Me a Coffee / Gumroad tip — **먼저 이것**)

## Why skip friend smoke

지인이 HN을 안 쓰면 스모크 신호만 흐려짐.  
대신: 자동 테스트로 회귀 막고 → **Show HN에 던져서** 실제 타깃에게 설치·사용 여부를 받는다.

## Show HN draft (English) — final

**Title (≤80 chars incl. “Show HN:”):**
```
Show HN: HN comments in a Chrome side panel (no userscript)
```

**Body (paste as-is):**
```
I kept opening the article in one tab and the HN thread in another. So I made a Chrome side panel that does the second tab for you.

HN Sidekick: click the icon while you’re reading a page. If that URL (or the HN item you’re on) has a discussion, you get the title, points, and the top ~5 top-level comments beside the page. No Tampermonkey.

Demo: https://github.com/parentingnow-support/hn-sidekick/blob/main/docs/demo.png
Repo: https://github.com/parentingnow-support/hn-sidekick

Install (unpacked until the Web Store listing is up):
1. Clone/download the repo
2. chrome://extensions → Developer mode → Load unpacked → folder with manifest.json
3. Open example.com (or any HN-discussed URL) → click the toolbar icon

Uses the public Algolia HN API. Today: best URL match + top 5 comments. Not yet: nested replies, picking among duplicate submissions.

If you try it, I’d love a one-liner on whether it actually helped on a real article.
```

**CTA (one):** Repo install — no price. Add CWS link in a comment when approved.

**Post tip:** Weekday morning US Eastern; don’t edit title after ranking starts.

## Pricing sense (USD, indie Chrome utility)

Rough ladder for a **small niche extension** (not Notion/ChatGPT):

| Band | Typical | Feels like |
|------|---------|------------|
| Tip / coffee | **$3–5** | 후원 — “감사” 수준, 거의 안 비쌈 |
| Cheap one-time | **$5–9** | 커피~점심 — “충동 가능” |
| Fair utility | **$12–19** | 제대로 산다 — 기능이 분명해야 함 |
| Steep (for this) | **$25+** | HN 사이드패널만으로는 비싸 보임 |

- **후원:** `$5` tip이 무난. `$9`도 후원이면 문제 없음 (강요 아님).  
- **Pro 일회성:** 첫 실험은 **`$9`** 추천.  
- Show HN / 첫 배포 단계에서는 **가격 CTA 넣지 말 것**.

## Later: Pro (after ~10 real users)

**지금은 후원만** — [GitHub Sponsors](https://github.com/sponsors/parentingnow-support) (`parentingnow-support`, repo `.github/FUNDING.yml`). Pro는 가설 — 구현·스토어 유료화 아직 안 함.

| | Choice |
|--|--------|
| **Feature (1)** | Top-level comments **5 → 20** (same plain-text panel) |
| **Price** | **`$9` one-time** (USD, Gumroad or Lemon Squeezy) |
| **Why $9** | Tip(`$5`)보다 “상품”, `$15+`보다 변명 덜 필요 |
| **Fallback** | 안 팔리면 Pro 접고 **`$5` tip**만 유지 |

**Copy (panel footer / README, later):**
```
Want more than 5 comments? Unlock top 20 — $9 one-time
```

**Donation copy (sooner, optional):**
```
Useful? Sponsor on GitHub — ~$5
https://github.com/sponsors/parentingnow-support
```

가입(세금/Stripe)은 `parentingnow-support` 계정으로  
https://github.com/sponsors/signup 한 번 완료해야 tip 링크가 살아남.

## Out of scope (now)

광고 · SEO 장문 · 풀 SaaS 랜딩 · 로그인 · Pro 구현 · CWS 유료 아이템.
