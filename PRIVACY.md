# Privacy Policy · 隐私政策

## English

Tab Links does not collect, transmit, or store any user data. It temporarily processes tab URLs and text you paste on your device. Copying writes the resulting list to your system clipboard at your request. The extension does not read the clipboard, keep a history, use analytics, or make network requests. When you ask it to open URLs, Chrome loads those destinations as ordinary browser navigations. [Manifest](extension/manifest.json) · [Popup code](extension/popup.js) · [Background code](extension/background.js) · [Offscreen clipboard code](extension/offscreen.js)

| Permission | Use |
| --- | --- |
| [`tabs`](extension/manifest.json#L9) | Read the open tab URLs needed to build the list for the scope you chose. |
| [`contextMenus`](extension/manifest.json#L9) | Add copy commands to the webpage and extension toolbar-icon menus, and a selected-tabs command to the tab strip when supported. |
| [`clipboardWrite`](extension/manifest.json#L9) | Write the requested list to the system clipboard. |
| [`offscreen`](extension/manifest.json#L9) | Open a hidden local extension page for clipboard writes when you use a right-click command or shortcut. |

## 简体中文

标签链接不收集、不传输、不存储任何用户数据。扩展仅在本机临时处理标签页网址和你粘贴进来的文本。执行复制时，扩展按你的请求将结果写入系统剪贴板。扩展不读取剪贴板、不保留历史记录、不使用分析统计，也不发起网络请求。你要求打开网址时，由 Chrome 正常加载对应页面。[Manifest](extension/manifest.json) · [弹窗代码](extension/popup.js) · [后台代码](extension/background.js) · [隐藏页面的剪贴板代码](extension/offscreen.js)

| 权限 | 用途 |
| --- | --- |
| [`tabs`](extension/manifest.json#L9) | 读取所选范围内的标签页网址，生成待复制的列表。 |
| [`contextMenus`](extension/manifest.json#L9) | 在网页和扩展图标的右键菜单里提供复制命令，并在支持的标签栏菜单里提供复制所选标签的命令。 |
| [`clipboardWrite`](extension/manifest.json#L9) | 按你的请求把网址列表写入系统剪贴板。 |
| [`offscreen`](extension/manifest.json#L9) | 从右键菜单或快捷键复制时，使用本地隐藏页面写入剪贴板。 |
