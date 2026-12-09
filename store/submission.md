# Chrome Web Store submission

## Single purpose

Tab Links helps users move between a set of Chrome tabs and a plain-text list of URLs. It copies the addresses of selected tabs, the current window, or all windows, and opens a batch of addresses supplied by the user.

## Permission justifications

| Permission | Developer Dashboard answer |
| --- | --- |
| [`tabs`](../manifest.json#L9) | The extension reads the URLs of open tabs to build the plain-text list the user requests. It queries tabs across windows so the user can choose the current selection, the current window, or all windows. |
| [`contextMenus`](../manifest.json#L9) | The extension provides a copy command with three scopes in the webpage and extension-toolbar context menus so users can copy without opening the popup. |
| [`clipboardWrite`](../manifest.json#L9) | The extension writes the requested URL list to the system clipboard when the user clicks a copy button, chooses a context-menu item, or presses a configured shortcut. The user pastes input into the popup manually. |
| [`offscreen`](../manifest.json#L9) | A packaged offscreen document with the `CLIPBOARD` reason performs clipboard writes triggered by the context menu or a shortcut because the Manifest V3 service worker has no DOM. The worker closes the document after the write. |

## Remote code and data usage

- **Are you using remote code?** No. All extension code runs from the packaged files. The browser navigating to a URL at the user’s request is ordinary page navigation. [Chrome’s remote-code guidance](https://developer.chrome.com/docs/extensions/develop/migrate/remote-hosted-code)
- **What user data is collected?** None. Leave every data category unchecked, including personally identifiable information, health information, financial and payment information, authentication information, personal communications, location, web history, user activity, and website content. Current tab addresses and manually pasted text are processed on the user’s device. The extension does not collect, transmit, or store them.
- **Data-use certifications.** Certify that user data is neither sold nor transferred outside approved use cases, used or transferred for purposes unrelated to the single purpose, or used or transferred for creditworthiness or lending. [Dashboard privacy guidance](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy)
- **Privacy policy URL.** Use the public copy of [PRIVACY.md](../PRIVACY.md) at `https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md`.
- **Homepage URL.** `https://github.com/jy-ppp/tab-links-copy-open-urls`

## Category and account checklist

Use **Workflow & Planning** for a tool that helps users copy and reopen sets of tabs. [Chrome Web Store categories](https://developer.chrome.com/docs/webstore/best-practices#choose-your-extensions-category-well)

- [ ] Choose the Google account that will own the listing and enable 2-Step Verification.
- [ ] Register the developer account, accept the developer agreement, and pay the one-time registration fee.
- [ ] Set a publisher display name and verify the publisher contact email. Complete any trader-status and verification fields shown for the intended distribution.
- [ ] Prepare the distribution settings, public privacy policy URL, support contact, [localized listings](listing), and [images](images). Generate the ZIP with `node tools/package.mjs`.

[Registration](https://developer.chrome.com/docs/webstore/register) · [Account setup](https://developer.chrome.com/docs/webstore/set-up-account) · [Program policies](https://developer.chrome.com/docs/webstore/program-policies/policies)
