---
title: "FocusDeck: Intentional Feed"
date: 2025-02-14
tags:
  - browser-extension
  - productivity
  - open-source
---

[FocusDeck](https://github.com/makeavish/FocusDeck) is a browser extension that shows your X feed one post at a time.

## Why I built this

I wanted to read ten posts and stop at ten. I also wanted to teach X what to show me less often, so I made "Not interested" a single keystroke.

<a href="./focusdeck-session-start.png" data-no-popover="true" data-router-ignore>
  <img src="./focusdeck-session-start.png" width="504" height="474" style="display: block; margin-inline: auto; height: auto" alt="FocusDeck’s session prompt with 10 posts selected and options for 20, 30 or a custom limit">
</a>

## How it works

- Pick how many posts to read. Use `J` and `K` to navigate, `S` to bookmark, and `X` for "Not interested".
- Each post counts once. Scrolling within a post or leaving a tab in the background uses no extra views. Reloading a tab restores its session.
- At the daily limit (100 posts by default), you can finish the current post and revisit posts from that session. The count resets at local midnight.
- Ads are hidden. You can let the Following tab scroll freely.

[Version 1.0.4](https://github.com/makeavish/FocusDeck#whats-new) fixes the stuck **Start** prompt on X's redesigned feed in Zen and other browsers.

## Under the hood

Chrome and Firefox share one TypeScript codebase. Settings and reading counts stay in your browser.

## Links

[Chrome Web Store](https://chromewebstore.google.com/detail/focusdeck-intentional-fee/pnfjneofemgjgapbomggpgpkedocpibp?hl=en) · [Firefox Add-ons](https://addons.mozilla.org/en-US/firefox/addon/focusdeck-intentional-feed/) · [Architecture](https://github.com/makeavish/FocusDeck/blob/main/docs/architecture.md) · [Privacy](https://github.com/makeavish/FocusDeck/blob/main/docs/privacy-policy.md)
