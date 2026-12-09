# Chrome Web Store submission answers

The text blocks are ready to paste. Each privacy text block is under 250 characters. For the privacy decision and official requirements, see the [Chinese submission checklist](SUBMIT.zh-CN.md).

## Store listing

| Dashboard field | Answer |
| --- | --- |
| Category | **Workflow & Planning** |
| Language | **English** for the primary listing. The package sets `default_locale` to `en`. |
| Title and summary | Supplied by the package. Check against the first two sections of the matching file in [listing/](listing/). |
| Description | Paste the plain-text block from the third section of [en.md](listing/en.md), then from the matching file for each of the other 15 locale selections. |
| Global screenshots | `en-1-copy.png`, `en-2-open.png`, `en-4-dark.png` from [images/](images/). |
| Localized screenshots | Chinese (Simplified) only: `zh_CN-1-copy.png`, `zh_CN-2-open.png`, `zh_CN-4-dark.png`. |
| Store icon | [icon-128.png](../extension/icons/icon-128.png), supplied in the package. Use the same file if the dashboard prompts for an upload. |
| Small promo tile | [promo-small.png](images/promo-small.png), optional. |
| Marquee promo tile | [promo-large.png](images/promo-large.png), optional. |
| Promo video and Localized promo video | Leave blank. |
| Official URL | Leave blank unless the publisher has a verified site for the extension. |
| Homepage URL | `https://github.com/jy-ppp/tab-links` |
| Support URL | `https://github.com/jy-ppp/tab-links/issues` if GitHub Issues is enabled. |
| Mature content | Off. |

[Store listing](https://developer.chrome.com/docs/webstore/cws-dashboard-listing) · [Categories](https://developer.chrome.com/docs/webstore/best-practices#choose-your-extensions-category-well)

## Privacy practices

### Single purpose description

```text
Tab Links lets users move between open Chrome tabs and a plain-text list of URLs. It copies URLs from selected tabs, the current window, or all windows, and opens URLs from a list the user pastes.
```

### tabs justification

```text
Reads URL fields from open tabs to build the list for the user's chosen copy scope. The current-window and all-windows scopes need URLs from multiple tabs, including inactive tabs. The URLs are processed on the device.
```

### contextMenus justification

```text
Adds copy commands to webpage and extension-icon context menus. On Chrome versions that expose the tab-strip menu context, it also adds a command to copy the selected tab URLs.
```

### clipboardWrite justification

```text
Writes the requested URL list to the system clipboard after a popup click, context-menu command, or configured shortcut. Background copy commands write through the packaged offscreen document. The extension never reads the clipboard.
```

### offscreen justification

```text
Creates a packaged offscreen document with the CLIPBOARD reason to write the requested list for menu commands and shortcuts. The Manifest V3 service worker has no DOM for that operation. The document is closed after the write.
```

### Remote code

**Are you using remote code?** Select **No, I am not using remote code.** Leave the justification blank. The extension runs packaged JavaScript. Chrome opens the URLs the user requests through ordinary browser navigation.

### Data usage

| Dashboard category | Answer |
| --- | --- |
| Personally identifiable information | Leave unchecked |
| Health information | Leave unchecked |
| Financial and payment information | Leave unchecked |
| Authentication information | Leave unchecked |
| Personal communications | Leave unchecked |
| Location | Leave unchecked |
| Web history | Check. The extension reads URLs of currently open tabs and processes them on the user's device. It does not access the Chrome browsing-history database or retain a history. |
| User activity | Leave unchecked. The current selection defines the copy scope. The extension does not track user interactions or build an activity log. |
| Website content | Leave unchecked. The extension does not access page contents. It extracts URLs from text the user explicitly pastes into the popup. |

Check all three certification boxes. User data is not sold or transferred outside approved uses, used or transferred for purposes unrelated to the single purpose, or used or transferred for creditworthiness or lending.

### Privacy policy URL

```text
https://github.com/jy-ppp/tab-links/blob/main/PRIVACY.md
```

Publish the updated [PRIVACY.md](../PRIVACY.md) at this URL and confirm it opens while signed out before submitting.

[Privacy practices](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) · [Local handling and disclosure](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq) · [Limited Use](https://developer.chrome.com/docs/webstore/program-policies/limited-use)

## Distribution

| Dashboard field | Answer |
| --- | --- |
| Visibility | **Public** |
| Distribution | **All regions** |
| Paid item / in-app purchases, if shown | Free. No in-app purchases. |

[Distribution](https://developer.chrome.com/docs/webstore/cws-dashboard-distribution) · [Pricing and payments](https://developer.chrome.com/docs/webstore/program-policies/terms#3_pricing_and_payments)

## Test instructions

**Username** and **Password** stay empty. **Additional instructions** is optional. This block is under 500 characters.

```text
No login required. Open two ordinary webpages and select both tabs (Cmd-click on macOS, Ctrl-click on Windows). Click the toolbar icon, choose Selected tabs, and paste into a text editor to verify one URL per line. Right-click the toolbar icon and try Copy tab links. Then paste two URLs into the popup and choose Open all. Optionally select Open in a new window and repeat.
```

[Test instructions](https://developer.chrome.com/docs/webstore/cws-dashboard-test-instructions)
