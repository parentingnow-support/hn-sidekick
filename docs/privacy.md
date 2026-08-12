# Privacy — HN Sidekick

**Last updated:** 2026-08-12

HN Sidekick is a Chrome extension that shows the Hacker News discussion for the page you are reading.

## What we access

- **Active tab URL** — used only to look up a matching HN story.
- **Network** — requests only to `https://hn.algolia.com/` (public HN Search / Items API). Links to `news.ycombinator.com` open in a normal browser tab when you click them.

## What we do not do

- No accounts or sign-in  
- No analytics or advertising SDKs  
- No selling or renting personal data  
- No collecting browsing history beyond the URL needed for the current lookup  
- No saving the page URL or comments on disk  

## Data leaving your device

The current page URL (and related URL candidates derived from it) is sent to Algolia’s public HN API to find the discussion. Comment text is fetched from that API and shown in the side panel on your device.

## Contact

Issues: https://github.com/parentingnow-support/hn-sidekick/issues
