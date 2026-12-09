# Tab Links

[![GitHub stars](https://img.shields.io/github/stars/jy-ppp/tab-links-copy-open-urls)](https://github.com/jy-ppp/tab-links-copy-open-urls/stargazers) [![License: MIT](https://img.shields.io/github/license/jy-ppp/tab-links-copy-open-urls)](LICENSE) [![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue)](manifest.json#L2)

Tab Links is an open-source Manifest V3 Chrome extension that copies URLs from selected tabs, the current window, or all windows and opens multiple URLs at once, without reading the clipboard or making network requests.

[License](LICENSE) · [Manifest and permissions](manifest.json#L2-L9) · [Copy and opening tests](urls.test.js) · [Privacy policy](PRIVACY.md)

[简体中文](README.zh-CN.md)

## Install

- From source, download and extract the [repository](https://github.com/jy-ppp/tab-links-copy-open-urls). In Chrome 116 or later, open `chrome://extensions`, turn on **Developer mode**, choose **Load unpacked**, and select the folder containing [manifest.json](manifest.json). [Chrome’s loading guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## Use

- **Popup.** Click the toolbar icon and choose **Selected tabs**, **Current window**, or **All windows**. The popup shows the tab count for each scope. [Popup](popup.html) · [Count logic](popup.js)
- **Right-click menus.** Inside a supported webpage or on the extension’s toolbar icon, choose **Copy tab links** and a scope. On Chrome versions that support the `tab` menu context, right-click a tab in the tab strip to copy the selected tabs directly. On Chrome’s internal pages or the Chrome Web Store, you can use the popup or a shortcut. [Menu code](background.js)
- **Keyboard shortcuts.** Set your own at `chrome://extensions/shortcuts`. The [four commands](manifest.json#L28-L33) cover the three copy scopes and opening the popup. All four start unassigned. [Chrome’s commands reference](https://developer.chrome.com/docs/extensions/reference/api/commands)
- **Open a batch.** Paste a list or text containing URLs into the popup and choose **Open all**, or press `⌘Enter` on macOS or `Ctrl+Enter` on Windows or Linux. By default, new tabs open in the background in the current window. **Open in a new window** gives the new window focus while the background worker handles the batch. [Popup code](popup.js) · [Background code](background.js)

## Permissions and privacy

The [Manifest V3 declaration](manifest.json#L2) requests exactly four permissions.

| Permission | What Tab Links uses it for |
| --- | --- |
| [`tabs`](manifest.json#L9) | Get the URLs of open tabs for the chosen scope. |
| [`contextMenus`](manifest.json#L9) | Add three copy choices to the webpage and toolbar-icon menus and one selected-tabs command to supported tab strips. |
| [`clipboardWrite`](manifest.json#L9) | Put the copied list on the clipboard. |
| [`offscreen`](manifest.json#L9) | Use a hidden extension page to write the clipboard when a menu item or shortcut runs in the background. |

The extension makes **0 network requests** and requests neither clipboard-read nor website host permissions. URL processing stays on your device. When you open a batch, Chrome loads the destinations you asked it to open. [Manifest](manifest.json#L9) · [Privacy policy](PRIVACY.md) · [Popup code](popup.js) · [Background code](background.js) · [Permission tests](locales.test.js)

## Languages

**10+ languages.** The interface follows Chrome’s display language and falls back to English. All 16 are English, 简体中文, 繁體中文, 日本語, 한국어, Español, Français, Deutsch, Português (Brasil), Русский, Italiano, Nederlands, Polski, Türkçe, Bahasa Indonesia, and Tiếng Việt. [Locale files](_locales) · [Locale tests](locales.test.js)

## FAQ

### How do I copy the URLs of all open tabs in Chrome?

Click the toolbar icon, then **All windows**. Choose **Current window** for just that window. The result has one URL per line, in window and tab order, with duplicates preserved. [Copy formatting tests](urls.test.js)

### How do I open multiple URLs at once?

Paste the list into the popup and click **Open all**. Use one address per line, or paste text or Markdown containing HTTP or HTTPS addresses. The parser accepts whole-line `http://`, `https://`, `file://`, `chrome://`, and `chrome-extension://` addresses, fills in schemes for bare domains and local addresses, and skips lines it cannot recognize. Chrome may reject individual addresses when it opens the batch. [Parser](urls.js) · [Parsing tests](urls.test.js) · [Background code](background.js)

### Why can I copy 14 tabs and reopen all 14, even when some URLs are the same?

Copying keeps one line per tab with an address, and opening preserves each occurrence in input order. If Chrome accepts all 14 entries, it opens 14 tabs. [Copy and duplicate tests](urls.test.js) · [Background code](background.js)

### Why doesn't it read my clipboard?

You paste into a normal text field using Chrome’s paste action. Tab Links processes the text you put there and only needs clipboard permission to write the list you choose to copy. [Popup code](popup.js) · [Manifest](manifest.json#L9)

### Can I copy only the selected tabs?

Yes. In the current window, hold `⌘` on macOS or `Ctrl` on Windows or Linux and click individual tabs, or use `Shift` to select a range. Then choose **Selected tabs**. [Selection logic](popup.js)

### Can I copy tab URLs by right-clicking in the tab strip?

Yes. When Chrome supports the `tab` menu context, right-click a tab and choose **Copy selected tab URLs**. That menu has one copy command for the current selection. The webpage and toolbar-icon menus offer all three scopes through their **Copy tab links** parent menu. [Menu code](background.js) · [Chrome contextMenus API](https://developer.chrome.com/docs/extensions/reference/api/contextMenus#type-ContextType)

## Comparison

Checked 2026-12-09. Steps below are for the listed paths and exclude installation and one-time setup. For the two generic extension categories, permissions and steps that depend on a specific implementation are listed as variable.

| Approach | Extensions to install | Clipboard-read permission | Copy tab URLs | Open a batch |
| --- | ---: | --- | --- | --- |
| Tab Links | 1 | No | 2 steps · open the popup, choose a scope | 3 steps · open the popup, paste, choose **Open all** |
| Two separate extensions, one per task | 2 | Varies | Varies | Varies |
| Two-in-one extension requiring clipboard read | 1 | Yes, by definition | Varies | Varies |
| Chrome’s built-in bookmarks | 0 | No extension permission | 6 steps · invoke **Bookmark all tabs**, save to a new folder, open Bookmark Manager, open the folder, select its bookmarks, copy | 2 steps for an existing bookmark folder on the bookmarks bar · right-click the folder, choose **Open all**. Starting from a list of URLs requires adding them as bookmarks first. |

Sources for the workflows and permission distinctions. [Tab Links popup](popup.html) · [Tab Links permissions](manifest.json#L9) · [Chrome keyboard shortcuts](https://support.google.com/chrome/answer/157179) · [Chrome bookmarks guide](https://support.google.com/chrome/answer/188842) · [Chromium bookmark copy on macOS](https://chromium.googlesource.com/chromium/src/+/46faceee7cf1c2564c4d11d34242b1981cbc28fa/components/bookmarks/browser/bookmark_pasteboard_helper_mac.mm#299) · [Chromium Open all](https://chromium.googlesource.com/chromium/src/+/28c75154ba3c91e5744c5b1483c2cc43cb435195/chrome/browser/ui/bookmarks/bookmark_context_menu_controller.cc#343)

## Accessibility

Use Tab and Shift+Tab to navigate and Enter or Space to activate buttons. The popup has visible keyboard focus, names each copy button with its scope and count for screen readers, and announces results in text. It supports light and dark palettes, system high-contrast mode (`forced-colors`), and reduced motion. [Popup markup](popup.html) · [Popup styles](popup.css) · [Contrast tests](contrast.test.js)

## Development and tests

The extension uses plain JavaScript, HTML, and CSS. From the repository root, run `node --test` to check URL parsing, copy formatting, localization, manifest settings, and light and dark contrast. Run `node tools/package.mjs` to create the distribution ZIP in `dist/`. [URL tests](urls.test.js) · [Locale and manifest tests](locales.test.js) · [Contrast tests](contrast.test.js) · [Packaging script](tools/package.mjs)

## License

[MIT](LICENSE) · [Changelog](CHANGELOG.md)

## Support

If Tab Links saves you time, giving it a star helps more people find it. If you run into a problem, please open an issue. [Repository](https://github.com/jy-ppp/tab-links-copy-open-urls) · [Issues](https://github.com/jy-ppp/tab-links-copy-open-urls/issues)
