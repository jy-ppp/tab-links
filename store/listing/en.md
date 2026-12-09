## Store title
Tab Links – Copy Tab URLs & Open Multiple Links

## Short description
One open-source extension to copy tab URLs and open links in bulk, with no clipboard reads or network requests.

## Detailed description

Tab Links is a Chrome extension that copies URLs from selected tabs, the current window, or all windows and opens multiple URLs at once from a list you paste. Everything is processed on your device: the extension never reads the clipboard and makes zero network requests. It uses Manifest V3 and is open source under the MIT license, with an interface available in 10+ languages.

### How to use it

Click the toolbar icon and choose a scope. The result has one address per line. Right-click a webpage or the toolbar icon for all three copy scopes. In Chrome versions that support tab-strip menus, right-click a tab to copy the current selection directly. To open a batch, paste into the popup and choose **Open all**. You can use the current window or a new one. Set your own shortcuts under `chrome://extensions/shortcuts`.

### Why four permissions?

`tabs` gets tab addresses, `contextMenus` adds the menu, `clipboardWrite` puts the result on the clipboard, and `offscreen` lets menu commands and shortcuts do that in the background. The extension requests no website access and collects no data.

### Can I use the current selection?

Yes. Select several tabs in the same window, then choose **Selected tabs**.

### Can I paste text with addresses in it?

Yes. The popup recognizes HTTP and HTTPS addresses in text or Markdown. Repeated entries are kept and opened in input order.

[Permissions](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Privacy](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Copy and opening tests](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

The source is on GitHub, and if you find Tab Links useful, you’re welcome to give it a star. https://github.com/jy-ppp/tab-links-copy-open-urls
