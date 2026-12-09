# Release placeholders

| Placeholder | Where to replace it |
| --- | --- |
| `CHROME_WEB_STORE_URL` | In [README.md](../README.md) and [README.zh-CN.md](../README.zh-CN.md), replace the Chrome Web Store link’s install anchor with the listing URL and remove the coming-soon label and placeholder comment. |

The repository is `https://github.com/jy-ppp/tab-links-copy-open-urls` (already in the READMEs, [manifest.json](../extension/manifest.json) and [submission.md](submission.md)). Make the source and MIT license publicly accessible before using the open-source description on the store.

For the repository, use a name such as `tab-links-copy-open-urls`, the first sentence of the English README as its description, and the topics `chrome-extension`, `browser-extension`, `manifest-v3`, `tabs`, `tab-manager`, `clipboard`, `url`, `productivity`, `privacy`, and `accessibility`. Use [the GitHub social preview](images/github-social-preview.png) in the repository settings and attach the distribution ZIP to the `v1.0.0` release after approval.

To regenerate the art, run `node tools/generate-store-art.mjs` using the existing Playwright Chromium installation. Set `TAB_LINKS_CHROMIUM_EXECUTABLE` to its Chromium headless shell executable if the default Chromium binary cannot start in the sandbox.
