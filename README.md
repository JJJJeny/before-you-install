# Before You Install

Checks that a copied install command is the official one. It knows 14 tools, such as Claude Code, Codex and Homebrew. For anything else, it says it doesn't know.

**Try it: [before-you-install.pages.dev](https://before-you-install.pages.dev)**. The Chrome extension isn't in the Chrome Web Store yet. To try it, open `chrome://extensions`, turn on Developer mode, press "Load unpacked" and pick the `extension` folder.

![A page shows the official command, but its Copy button copies a different one. The extension warns that it isn't the official Claude Code command.](docs/screenshot.png)

The check compares text with a list that was checked by hand on December 26 to 28, 2026. It also warns about 130 addresses that fifteen security reports name as fake, and says who reported each one. The website lists the reports. Addresses a report only suspects, and real websites that were broken into, are left out. It uses no AI. What you copy stays in your browser.

**Found a wrong answer, or an official command that changed?** Open an issue with the tool's name and a link to the maker's own page. If your address is on the list of reported fakes by mistake, open an issue too.

## Read the code

Nothing here is minified. It uses no libraries and needs no build step.

**Start with `verify.html`.** Double-click it. It shows every official command next to the maker's guide, runs 806 checks and lets you try to fool it.

| File | What it does |
| --- | --- |
| `extension/core.js` | The official list, the reported fakes and the comparison. Read this first. |
| `extension/hook.js` | Sees what a page's Copy button puts on the clipboard. |
| `extension/watch.js` | Notices a copy and asks core.js about it. |
| `extension/panel.js` | Draws the answer. |
| `extension/background.js` | Marks the icon after a warning, and shows the warning again if the page hides it. |
| `extension/popup.*` | The small window behind the extension's icon. |
| `extension/welcome.*` | The page that opens once after installing. |
| `extension/manifest.json` | What the extension is allowed to do. |
| `site/proof.js` | Why we believe each source is the maker's, with links. |
| `tests.js` | The 806 cases: official commands, reported fakes, tricks and everyday input. |
| `deploy/` | Puts the website and its public counter on Cloudflare. |
| `site/`, `privacy/` | The website and the privacy policy. |

## Check that it sends nothing

In Terminal, go to this folder and run:

    grep -nE "fetch|XMLHttpRequest|WebSocket|sendBeacon|EventSource|importScripts|chrome\.storage" extension/*.js

It should print nothing. These are the usual ways for an extension to send or store data. The code does use `chrome.runtime`, `chrome.tabs` and `chrome.action`, only to pass a warning between the extension's own parts and to mark its icon. The last warning of each tab stays in memory. You can also load the `extension` folder at `chrome://extensions`, copy a command and watch the Network tab.

## Limits

These checks show the code does what it says on these cases. They don't prove that no trick can get past it.

This is an independent project. It isn't made or endorsed by the companies it lists.

## License

MIT. The Overpass fonts have their own license, in `site/fonts/LICENSE.txt`.
