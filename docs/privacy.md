# Privacy — HN Sidekick

**Last updated:** 2026-08-10

HN Sidekick is a Chrome extension that shows the Hacker News discussion for the page you are reading.

## What we access

- **Active tab URL** — used only to look up a matching HN story.
- **Network** — requests to `https://hn.algolia.com/` (HN Search / Items API) and links you open on `https://news.ycombinator.com/`.

## What we do not do

- No accounts or sign-in  
- No analytics or advertising SDKs  
- No selling or renting personal data  
- No collecting browsing history beyond the URL needed for the current lookup  
- `storage` permission is reserved for future local preferences; Phase 1 does not sync personal profiles to a server  

## Data leaving your device

The current page URL (and related URL candidates derived from it) is sent to Algolia’s public HN API to find the discussion. Comment text is fetched from that API and shown in the side panel on your device.

## Contact

Issues: https://github.com/parentingnow-support/hn-sidekick/issues
