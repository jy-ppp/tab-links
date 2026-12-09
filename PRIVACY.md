# Privacy Policy · 隐私政策

## English

Tab Links processes open tab URLs and text you paste temporarily on your device. It uses tab URLs for the copy scopes and context-menu controls, and uses pasted text to extract the addresses you choose to open. A copy command writes the resulting list to your system clipboard. When you ask to open URLs, Chrome loads those destinations as ordinary browser navigations.

The developer does not receive those URLs or text. The extension does not keep a history, read the clipboard, run analytics, make its own network requests, or sell or share user data with third parties. Tab Links uses information obtained through Chrome APIs in compliance with the Chrome Web Store User Data Policy, including its Limited Use requirements. [Manifest](extension/manifest.json) · [Popup code](extension/popup.js) · [Background code](extension/background.js) · [Offscreen clipboard code](extension/offscreen.js)

| Permission | Use |
| --- | --- |
| [`tabs`](extension/manifest.json#L9) | Read the open tab URLs needed to build the list for the scope you chose. |
| [`contextMenus`](extension/manifest.json#L9) | Add copy commands to the webpage and extension toolbar-icon menus, and a selected-tabs command to the tab strip when supported. |
| [`clipboardWrite`](extension/manifest.json#L9) | Write the requested list to the system clipboard. |
| [`offscreen`](extension/manifest.json#L9) | Open a hidden local extension page for clipboard writes when you use a right-click command or shortcut. |

## 简体中文

标签链接在本机临时处理已打开的标签页网址和你粘贴的文本。扩展使用标签页网址提供按范围复制和右键菜单功能，从粘贴的文本中提取你要打开的网址。执行复制时，扩展将结果写入系统剪贴板。你要求打开网址时，由 Chrome 正常加载对应页面。

开发者不会收到这些网址或文本。扩展不保留历史记录、不读取剪贴板、不使用分析统计、不自行发起网络请求，也不出售或向第三方共享用户数据。标签链接使用通过 Chrome API 获取的信息时遵守 Chrome Web Store 用户数据政策，包括其中的 Limited Use（有限使用）要求。[Manifest](extension/manifest.json) · [弹窗代码](extension/popup.js) · [后台代码](extension/background.js) · [隐藏页面的剪贴板代码](extension/offscreen.js)

| 权限 | 用途 |
| --- | --- |
| [`tabs`](extension/manifest.json#L9) | 读取所选范围内的标签页网址，生成待复制的列表。 |
| [`contextMenus`](extension/manifest.json#L9) | 在网页和扩展图标的右键菜单里提供复制命令，并在支持的标签栏菜单里提供复制所选标签的命令。 |
| [`clipboardWrite`](extension/manifest.json#L9) | 按你的请求把网址列表写入系统剪贴板。 |
| [`offscreen`](extension/manifest.json#L9) | 从右键菜单或快捷键复制时，使用本地隐藏页面写入剪贴板。 |
