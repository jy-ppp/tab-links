# 标签链接

标签链接是一款开源的 Manifest V3 Chrome 扩展，可复制选中的标签页、当前窗口或所有窗口的标签页网址，也能一次打开一批网址，扩展不读取剪贴板，也不联网。

[English](README.md)

## 安装

- [Chrome 网上应用店](CHROME_WEB_STORE_URL)
- 从源码加载。下载并解压[源码仓库](https://github.com/jy-ppp/tab-links-copy-open-urls)，在 Chrome 116 或更新版本中打开 `chrome://extensions`，开启「开发者模式」，点击「加载已解压的扩展程序」，选择含有 [manifest.json](manifest.json) 的目录。[Chrome 官方加载指南](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world#load-unpacked)

## 用法

- **弹窗**。点击工具栏的扩展图标，选择「选中的标签」「当前窗口」或「所有窗口」。每行右侧显示对应的标签页数量。
- **右键菜单**。在支持的网页内容区或扩展图标上点右键，展开「复制标签链接」并选择范围。在 Chrome 内部页面和网上应用店可用弹窗或快捷键。
- **快捷键**。到 `chrome://extensions/shortcuts` 自行设置。[四个命令](manifest.json#L28-L33)分别对应三种复制范围和打开弹窗，均无默认键。[Chrome 快捷键 API 文档](https://developer.chrome.com/docs/extensions/reference/api/commands)
- **批量打开**。在弹窗里粘贴网址列表或含网址的文本，点「全部打开」，也可以在 macOS 按 `⌘Enter`、在 Windows 或 Linux 按 `Ctrl+Enter`。默认在当前窗口末尾后台打开，勾选「在新窗口打开」可把这批网址放进同一个新窗口。

## 权限与隐私

[Manifest V3 配置](manifest.json#L2)只申请四项权限。

| 权限 | 用途 |
| --- | --- |
| [`tabs`](manifest.json#L9) | 获取所选范围内的标签页网址。 |
| [`contextMenus`](manifest.json#L9) | 在网页和扩展图标的右键菜单添加三个复制选项。 |
| [`clipboardWrite`](manifest.json#L9) | 把复制出的链接写入剪贴板。 |
| [`offscreen`](manifest.json#L9) | 在后台响应右键菜单或快捷键时，用隐藏页面写入剪贴板。 |

扩展发起的网络请求为 **0**，也不申请读取剪贴板或访问网站的权限。网址只在本机处理。点击「全部打开」后，由 Chrome 加载你指定的页面。[Manifest](manifest.json#L9) · [隐私政策](PRIVACY.md) · [弹窗代码](popup.js) · [后台代码](background.js) · [权限测试](locales.test.js)

## 界面语言

支持 **10+ 种语言**，跟随 Chrome 的显示语言，其他语言默认显示英文。完整 16 种为英语、简体中文、繁体中文、日语、韩语、西班牙语、法语、德语、巴西葡萄牙语、俄语、意大利语、荷兰语、波兰语、土耳其语、印度尼西亚语和越南语。[语言文件](_locales) · [语言测试](locales.test.js)

## 常见问题

### Chrome 怎么一次复制所有标签页的网址？

点工具栏里的扩展图标，再点「所有窗口」。只要当前窗口时，点「当前窗口」。结果每行一个网址，按窗口和标签页位置排列，保留重复网址。[复制格式测试](urls.test.js)

### 怎么一次打开多个网址？

把列表粘贴进弹窗，再点「全部打开」。可以每行填一个网址，也可以粘贴含 HTTP 或 HTTPS 链接的普通文本或 Markdown。扩展会跳过无法识别的行，同一个网址只打开一次。[网址解析测试](urls.test.js)

### 为什么不需要读剪贴板？

由你用 Chrome 的粘贴操作把文本放进输入框。扩展只处理输入框里的文本，执行复制时才用写入剪贴板权限。[弹窗代码](popup.js) · [Manifest](manifest.json#L9)

### 能只复制选中的标签吗？

可以。在当前窗口按住 `⌘`（macOS）或 `Ctrl`（Windows、Linux）逐个点击标签，也可以按住 `Shift` 选择连续范围，然后点「选中的标签」。

### 能在标签栏上右键复制吗？

可以，前提是 Chrome 版本支持 `tab` 菜单类型：选中几个标签，在其中一个上点右键，选范围即可。旧版本里这一项不会出现，同样的菜单可以在网页上或扩展的工具栏图标上点右键找到。[菜单注册代码](background.js) · [Chrome 菜单 API 文档](https://developer.chrome.com/docs/extensions/reference/api/contextMenus#type-ContextType)

## 对比

核对日期为 2026-12-09。步数按表中所列路径计算，安装和一次性设置另计。两类第三方扩展的具体权限和操作取决于实现。

| 做法 | 要装几个扩展 | 要读剪贴板权限吗 | 复制网址 | 批量打开 |
| --- | ---: | --- | --- | --- |
| 标签链接 | 1 | 否 | 2 步，打开弹窗 → 选范围 | 3 步，打开弹窗 → 粘贴 → 「全部打开」 |
| 分别装两个扩展，各负责一个功能 | 2 | 视实现而定 | 视实现而定 | 视实现而定 |
| 需要读剪贴板的二合一扩展 | 1 | 是，由该类别定义 | 视实现而定 | 视实现而定 |
| Chrome 自带书签 | 0 | 无扩展权限 | 6 步，调用「为所有标签页添加书签」 → 保存到新文件夹 → 打开书签管理器 → 打开文件夹 → 选中书签 → 复制 | 书签栏已有文件夹时 2 步，右键文件夹 → 「全部打开」。如果手头是网址列表，先将网址加入书签。 |

步骤和权限依据。[标签链接弹窗](popup.html) · [Chrome 键盘快捷键](https://support.google.com/chrome/answer/157179?hl=zh-Hans) · [Chrome 书签指南](https://support.google.com/chrome/answer/188842?hl=zh-Hans) · [Chromium 书签复制实现](https://chromium.googlesource.com/chromium/src/+/e6b7345adcbe460f4c4c750cd01b5a4f5db5bdd5/components/bookmarks/browser/bookmark_node_data.cc#184) · [Chromium 全部打开实现](https://chromium.googlesource.com/chromium/src/+/28c75154ba3c91e5744c5b1483c2cc43cb435195/chrome/browser/ui/bookmarks/bookmark_context_menu_controller.cc#343) · [Chrome 权限文档](https://developer.chrome.com/docs/extensions/reference/permissions-list)

## 无障碍

用 Tab 和 Shift+Tab 移动焦点，用 Enter 或 Space 激活按钮。弹窗有可见的焦点框，读屏软件可读到复制按钮的范围和数量，操作结果会以文字播报。支持浅色和深色配色、系统高对比度模式（`forced-colors`）和减少动效。[弹窗结构](popup.html) · [界面样式](popup.css) · [对比度测试](contrast.test.js)

## 开发与测试

扩展使用原生 JavaScript、HTML 和 CSS。在仓库根目录运行 `node --test`，可检查网址解析、复制格式、多语言、manifest 和浅色及深色对比度。运行 `node tools/package.mjs` 会在 `dist/` 生成分发 ZIP。

## 许可证

[MIT](LICENSE) · [更新记录](CHANGELOG.md)
