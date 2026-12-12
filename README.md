# <img src="extension/icons/icon-32.png" width="32" height="32" alt="Tab Links icon"> Tab Links

Tab Links is an open-source Manifest V3 Chrome extension that copies URLs from selected tabs, the current window, or all windows and opens multiple URLs at once, without reading the clipboard or making network requests.

[![GitHub stars](https://img.shields.io/github/stars/jy-ppp/tab-links)](https://github.com/jy-ppp/tab-links/stargazers) [![License MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE) [![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue)](extension/manifest.json#L2) [![Languages 16](https://img.shields.io/badge/Languages-16-blue)](extension/_locales) [![Permissions 4](https://img.shields.io/badge/Permissions-4-blue)](extension/manifest.json#L9) [![Network requests 0](https://img.shields.io/badge/Network_requests-0-blue)](PRIVACY.md)

[Chrome Web Store](https://chromewebstore.google.com/detail/iobnhlkfmoikennopjlmnkkfjengfmbf) · [Install from source](#install-from-source) · [简体中文](README.zh-CN.md)

![Light and dark popups show Selected tabs (3), Current window (12), and All windows (28), plus a URL input, a new-window checkbox, and an Open all button.](docs/popup.png)

## What it does

- **Copy tab URLs** from three scopes, with a count beside each copy button. [Popup code](extension/popup.js)
- **Open multiple links** pasted as a list or embedded in text or Markdown. [Parser tests](tests/urls.test.js)
- **Keep repeated URLs** in the order they appear in the list. [URL tests](tests/urls.test.js)
- **Use Chrome’s display language** in 16 supported languages, with English as the fallback. [Language files](extension/_locales)

![Illustration of a Chrome tab strip with three selected tabs and a Copy selected tab URLs command in the right-click menu.](docs/tab-menu.png)

## Install

Install [Tab Links from the Chrome Web Store](https://chromewebstore.google.com/detail/iobnhlkfmoikennopjlmnkkfjengfmbf).

### Install from source

Load the `extension/` folder in Chrome 116 or later. Download and extract the [source repository](https://github.com/jy-ppp/tab-links). At `chrome://extensions`, enable **Developer mode**, click **Load unpacked**, and select the folder containing [manifest.json](extension/manifest.json).

## Use

- **Popup.** Click the toolbar icon, then choose a copy scope or paste URLs and click **Open all**. Select **Open in a new window** to keep the batch separate. [Popup](extension/popup.html)
- **Right-click.** On a supported webpage or the toolbar icon, expand **Copy tab links**. On supported tab strips, choose **Copy selected tab URLs**. [Menu code](extension/background.js)
- **Shortcuts.** At `chrome://extensions/shortcuts`, assign keys to open the popup or copy any scope. In the popup, use `⌘Enter` or `Ctrl+Enter` to open URLs. [Commands](extension/manifest.json#L28-L33)

## Permissions and privacy

Tab Links uses four permissions. It makes **0 network requests** and never reads the clipboard.

| Permission | Use | Code |
| --- | --- | --- |
| `tabs` | Read URLs from open tabs. | [Tab query](extension/popup.js) |
| `contextMenus` | Add right-click copy commands. | [Menu registration](extension/background.js) |
| `clipboardWrite` | Write the requested list to the clipboard. | [Clipboard write](extension/offscreen.js) |
| `offscreen` | Write the clipboard from a hidden page for menus and shortcuts. | [Offscreen document](extension/background.js) |

URL processing stays on your device. When you open a batch, Chrome loads the destinations you chose. [Manifest](extension/manifest.json#L9) · [Privacy policy](PRIVACY.md)

## FAQ

### How do I copy all tab URLs at once?

Click **All windows** in the popup. You get one URL per line, in window and tab order. [Copy tests](tests/urls.test.js)

### How do I open multiple URLs at once?

Paste a list or text containing HTTP or HTTPS links, then click **Open all**. [Parser](extension/urls.js)

### Can I copy selected tabs from the tab strip’s right-click menu?

Yes, when Chrome supports the `tab` menu context. Select tabs in the same window and choose **Copy selected tab URLs**. [Menu code](extension/background.js)

### Why keep duplicate URLs?

Each tab gets its own line, even when two tabs share a URL. Each repeated entry opens again in input order. [URL tests](tests/urls.test.js)

### Why doesn’t Tab Links read the clipboard?

Chrome handles the paste action. The extension processes the text you put into the field. [Popup code](extension/popup.js)

## Comparison

Checked 2026-12-09. Steps exclude installation and one-time setup. [Tab Links popup](extension/popup.html) · [Chrome shortcuts](https://support.google.com/chrome/answer/157179) · [Chrome bookmarks](https://support.google.com/chrome/answer/188842)

| Approach | Extensions | Clipboard read | Copy tab URLs | Open multiple URLs |
| --- | ---: | --- | --- | --- |
| Tab Links | 1 | No | 2 steps from the toolbar | 3 steps from the toolbar |
| Separate extensions for copy and open | 2 | Varies | Varies | Varies |
| Chrome bookmarks | 0 | No extension permission | Bookmark all tabs, then copy them in Bookmark Manager | Open all from an existing bookmark folder |

## Accessibility

The popup supports keyboard navigation, visible focus, screen-reader announcements, light and dark modes, forced colors, and reduced motion. [Popup markup](extension/popup.html) · [Contrast tests](tests/contrast.test.js)

## Development

From the repository root, run `node --test` and use `node tools/package.mjs` to build the ZIP in `dist/`. [Tests](tests) · [Packaging script](tools/package.mjs)

## Support

If Tab Links helps you, please [star the repository](https://github.com/jy-ppp/tab-links). To report a problem, [open an issue](https://github.com/jy-ppp/tab-links/issues).

## License

[MIT](LICENSE) · [Changelog](CHANGELOG.md)
