# Tab Links

Tab Links is an open-source Manifest V3 Chrome extension that copies URLs from selected tabs, the current window, or all windows and opens multiple URLs at once, without reading the clipboard or making network requests.

[简体中文](README.zh-CN.md)

## Install

- [Chrome Web Store](CHROME_WEB_STORE_URL)
- From source, download and extract the [repository](https://github.com/jy-ppp/tab-links-copy-open-urls). In Chrome 116 or later, open `chrome://extensions`, turn on **Developer mode**, choose **Load unpacked**, and select the folder containing [manifest.json](manifest.json). [Chrome’s loading guide](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## Use

- **Popup.** Click the toolbar icon and choose **Selected tabs**, **Current window**, or **All windows**. The popup shows the tab count for each scope.
- **Right-click menu.** Right-click inside a supported webpage or on the extension’s toolbar icon and choose **Copy tab links** and a scope. Use the popup or a shortcut on Chrome’s internal pages and the Chrome Web Store.
- **Keyboard shortcuts.** Set your own at `chrome://extensions/shortcuts`. The [four commands](manifest.json#L28-L33) cover the three copy scopes and opening the popup. All four start unassigned. [Chrome’s commands reference](https://developer.chrome.com/docs/extensions/reference/api/commands)
- **Open a batch.** Paste a list or text containing URLs into the popup and choose **Open all**, or press `⌘Enter` on macOS or `Ctrl+Enter` on Windows or Linux. By default, new tabs open in the background at the end of the current window. Choose **Open in a new window** to put the batch in a separate window.

## Permissions and privacy

The [Manifest V3 declaration](manifest.json#L2) requests exactly four permissions.

| Permission | What Tab Links uses it for |
| --- | --- |
| [`tabs`](manifest.json#L9) | Get the URLs of open tabs for the chosen scope. |
| [`contextMenus`](manifest.json#L9) | Add the three copy choices to the webpage and toolbar-icon menus. |
| [`clipboardWrite`](manifest.json#L9) | Put the copied list on the clipboard. |
| [`offscreen`](manifest.json#L9) | Use a hidden extension page to write the clipboard when a menu item or shortcut runs in the background. |

The extension makes **0 network requests** and requests neither clipboard-read nor website host permissions. URL processing stays on your device. When you open a batch, Chrome loads the destinations you asked it to open. [Manifest](manifest.json#L9) · [Privacy policy](PRIVACY.md) · [Popup code](popup.js) · [Background code](background.js) · [Permission tests](locales.test.js)

## Languages

**10+ languages.** The interface follows Chrome’s display language and falls back to English. All 16 are English, 简体中文, 繁體中文, 日本語, 한국어, Español, Français, Deutsch, Português (Brasil), Русский, Italiano, Nederlands, Polski, Türkçe, Bahasa Indonesia, and Tiếng Việt. [Locale files](_locales) · [Locale tests](locales.test.js)

## FAQ

### How do I copy the URLs of all open tabs in Chrome?

Click the toolbar icon, then **All windows**. Choose **Current window** for just that window. The result has one URL per line, in window and tab order, with duplicates preserved. [Copy formatting tests](urls.test.js)

### How do I open multiple URLs at once?

Paste the list into the popup and click **Open all**. One address per line works well. The popup also finds HTTP and HTTPS addresses in text or Markdown, skips unrecognized lines, and opens each recognized address once. [Parsing tests](urls.test.js)

### Why doesn't it read my clipboard?

You paste into a normal text field using Chrome’s paste action. Tab Links processes the text you put there and only needs clipboard permission to write the list you choose to copy. [Popup code](popup.js) · [Manifest](manifest.json#L9)

### Can I copy only the selected tabs?

Yes. In the current window, hold `⌘` on macOS or `Ctrl` on Windows or Linux and click individual tabs, or use `Shift` to select a range. Then choose **Selected tabs**.

### Can I right-click a tab in the tab strip?

Yes, on Chrome versions that support the `tab` menu context: select the tabs, right-click one of them, and choose a scope. On older versions that item does not appear, and the same menu is available by right-clicking the web page or the extension's toolbar icon. [Menu registration](background.js) · [Chrome contextMenus API](https://developer.chrome.com/docs/extensions/reference/api/contextMenus#type-ContextType)

## Comparison

Checked 2026-12-09. Steps below are for the listed paths and exclude installation and one-time setup. For the two generic extension categories, permissions and steps that depend on a specific implementation are listed as variable.

| Approach | Extensions to install | Clipboard-read permission | Copy tab URLs | Open a batch |
| --- | ---: | --- | --- | --- |
| Tab Links | 1 | No | 2 steps · open the popup, choose a scope | 3 steps · open the popup, paste, choose **Open all** |
| Two separate extensions, one per task | 2 | Varies | Varies | Varies |
| Two-in-one extension requiring clipboard read | 1 | Yes, by definition | Varies | Varies |
| Chrome’s built-in bookmarks | 0 | No extension permission | 6 steps · invoke **Bookmark all tabs**, save to a new folder, open Bookmark Manager, open the folder, select its bookmarks, copy | 2 steps for an existing bookmark folder on the bookmarks bar · right-click the folder, choose **Open all**. Starting from a list of URLs requires adding them as bookmarks first. |

Sources for the workflows and permission distinctions. [Tab Links popup](popup.html) · [Chrome keyboard shortcuts](https://support.google.com/chrome/answer/157179) · [Chrome bookmarks guide](https://support.google.com/chrome/answer/188842) · [Chromium bookmark copy](https://chromium.googlesource.com/chromium/src/+/e6b7345adcbe460f4c4c750cd01b5a4f5db5bdd5/components/bookmarks/browser/bookmark_node_data.cc#184) · [Chromium Open all](https://chromium.googlesource.com/chromium/src/+/28c75154ba3c91e5744c5b1483c2cc43cb435195/chrome/browser/ui/bookmarks/bookmark_context_menu_controller.cc#343) · [Chrome permissions reference](https://developer.chrome.com/docs/extensions/reference/permissions-list)

## Accessibility

Use Tab and Shift+Tab to navigate and Enter or Space to activate buttons. The popup has visible keyboard focus, names each copy button with its scope and count for screen readers, and announces results in text. It supports light and dark palettes, system high-contrast mode (`forced-colors`), and reduced motion. [Popup markup](popup.html) · [Popup styles](popup.css) · [Contrast tests](contrast.test.js)

## Development and tests

The extension uses plain JavaScript, HTML, and CSS. From the repository root, run `node --test` to check URL parsing, copy formatting, localization, manifest settings, and light and dark contrast. Run `node tools/package.mjs` to create the distribution ZIP in `dist/`.

## License

[MIT](LICENSE) · [Changelog](CHANGELOG.md)
