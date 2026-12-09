## Store title
Tab Links – Copy Tab URLs & Open Multiple Links

## Short description
One open-source extension to copy tab URLs and open links in bulk, with no clipboard reads or network requests.

## Detailed description

Tab Links copies URLs from selected tabs, the current window, or all windows and opens multiple URLs at once from a list you paste. Everything is processed on your device: the extension never reads the clipboard and makes zero network requests. It uses Manifest V3 and is open source under the MIT license, with an interface available in 10+ languages.

### How to use it

Click the toolbar icon and choose a scope. The result has one address per line. On a webpage, you can also right-click and choose **Copy tab links**. To open a batch, paste into the popup and choose **Open all**. You can use the current window or a new one. Set your own shortcuts under `chrome://extensions/shortcuts`.

### Why four permissions?

`tabs` gets tab addresses, `contextMenus` adds the menu, `clipboardWrite` puts the result on the clipboard, and `offscreen` lets menu commands and shortcuts do that in the background. The extension requests no website access and collects no data.

### Can I use the current selection?

Yes. Select several tabs in the same window, then choose **Selected tabs**.

### Can I paste text with addresses in it?

Yes. The popup recognizes HTTP and HTTPS addresses in text or Markdown and keeps duplicates, so a copied list reopens exactly as it was.
