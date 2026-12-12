# <img src="extension/icons/icon-32.png" width="32" height="32" alt="Tab Links icon"> Tab Links

标签链接是一款开源的 Manifest V3 Chrome 扩展，可复制选中的标签页、当前窗口或所有窗口的标签页网址，也能一次打开一批网址，扩展不读取剪贴板，也不联网。

[![GitHub stars](https://img.shields.io/github/stars/jy-ppp/tab-links)](https://github.com/jy-ppp/tab-links/stargazers) [![License MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE) [![Manifest V3](https://img.shields.io/badge/Manifest-V3-blue)](extension/manifest.json#L2) [![Languages 16](https://img.shields.io/badge/Languages-16-blue)](extension/_locales) [![Permissions 4](https://img.shields.io/badge/Permissions-4-blue)](extension/manifest.json#L9) [![Network requests 0](https://img.shields.io/badge/Network_requests-0-blue)](PRIVACY.md)

[Chrome 网上应用店](https://chromewebstore.google.com/detail/iobnhlkfmoikennopjlmnkkfjengfmbf) · [从源码安装](#从源码安装) · [English](README.md)

![浅色和深色弹窗均显示选中的标签页（3）、当前窗口（12）和所有窗口（28），以及网址输入框、在新窗口打开复选框和全部打开按钮。](docs/popup.zh-CN.png)

## 功能

- **复制标签页网址**，可选三种范围，每个按钮显示对应数量。[弹窗代码](extension/popup.js)
- **一次打开多个链接**，支持网址列表、含链接的普通文本和 Markdown。[解析测试](tests/urls.test.js)
- **保留重复网址**，按列表里的顺序逐个打开。[网址测试](tests/urls.test.js)
- **跟随 Chrome 显示语言**，支持 16 种语言，其他语言默认显示英文。[语言文件](extension/_locales)

![Chrome 标签栏示意图：选中了三个标签页，右键菜单中有「复制选中的标签页链接」命令。](docs/tab-menu.png)

## 安装

从 [Chrome 网上应用店安装标签链接](https://chromewebstore.google.com/detail/iobnhlkfmoikennopjlmnkkfjengfmbf)。

### 从源码安装

在 Chrome 116 或更新版本中加载 `extension/` 目录。 下载并解压[源码仓库](https://github.com/jy-ppp/tab-links)。 打开 `chrome://extensions`，开启「开发者模式」，点「加载已解压的扩展程序」，选择含有 [manifest.json](extension/manifest.json) 的目录。

## 用法

- **弹窗**。点工具栏图标，选择复制范围，或粘贴网址后点「全部打开」。勾选「在新窗口打开」可把这批网址单独打开。[弹窗](extension/popup.html)
- **右键**。在支持的网页或工具栏图标上，展开「复制标签链接」。标签栏支持时，选择「复制选中的标签页链接」。[菜单代码](extension/background.js)
- **快捷键**。在 `chrome://extensions/shortcuts` 给弹窗和三个复制范围设置快捷键。在弹窗里按 `⌘Enter` 或 `Ctrl+Enter` 可打开网址。[快捷键配置](extension/manifest.json#L28-L33)

## 权限与隐私

标签链接使用四项权限，发起的网络请求为 **0**，也不读取剪贴板。

| 权限 | 用途 | 代码 |
| --- | --- | --- |
| `tabs` | 获取已打开的标签页网址。 | [标签页查询](extension/popup.js) |
| `contextMenus` | 添加右键复制命令。 | [菜单注册](extension/background.js) |
| `clipboardWrite` | 将你要复制的列表写入剪贴板。 | [写入代码](extension/offscreen.js) |
| `offscreen` | 用隐藏页面处理右键菜单和快捷键的剪贴板写入。 | [隐藏页面调用](extension/background.js) |

网址只在本机处理。批量打开时，由 Chrome 加载你指定的网页。[权限声明](extension/manifest.json#L9) · [隐私政策](PRIVACY.md)

## 常见问题

### 怎么一次复制所有标签页的网址？

在弹窗里点「所有窗口」。每行一个网址，按窗口和标签页位置排列。[复制测试](tests/urls.test.js)

### 怎么一次打开多个网址？

粘贴网址列表或包含 HTTP、HTTPS 链接的文本，再点「全部打开」。[解析代码](extension/urls.js)

### 能在标签栏上右键复制选中的标签页吗？

可以，前提是 Chrome 支持 `tab` 菜单类型。在同一窗口选中标签页，右键点「复制选中的标签页链接」。[菜单代码](extension/background.js)

### 为什么不去重？

每个有网址的标签页各占一行，即使网址相同。批量打开时，重复的网址也会按输入顺序逐个打开。[网址测试](tests/urls.test.js)

### 为什么不读剪贴板？

Chrome 负责粘贴，扩展只处理你放进输入框的文字。[弹窗代码](extension/popup.js)

## 对比

核对日期为 2026-12-09。步数不含安装和一次性设置。 [标签链接弹窗](extension/popup.html) · [Chrome 快捷键](https://support.google.com/chrome/answer/157179?hl=zh-Hans) · [Chrome 书签](https://support.google.com/chrome/answer/188842?hl=zh-Hans)

| 做法 | 扩展数量 | 读取剪贴板 | 复制标签页网址 | 一次打开多个网址 |
| --- | ---: | --- | --- | --- |
| 标签链接 | 1 | 否 | 从工具栏开始 2 步 | 从工具栏开始 3 步 |
| 分别用两个扩展复制和打开 | 2 | 视实现而定 | 视实现而定 | 视实现而定 |
| Chrome 书签 | 0 | 无扩展权限 | 为所有标签页添加书签，再到书签管理器复制 | 在已有文件夹上选择「全部打开」 |

## 无障碍

弹窗支持键盘导航、可见的焦点框、读屏播报、浅色和深色模式、系统高对比度和减少动效。[弹窗结构](extension/popup.html) · [对比度测试](tests/contrast.test.js)

## 开发

在仓库根目录运行 `node --test`，运行 `node tools/package.mjs` 可在 `dist/` 生成 ZIP。[测试](tests) · [打包脚本](tools/package.mjs)

## 支持

如果标签链接帮你省了时间，欢迎给[仓库点个 star](https://github.com/jy-ppp/tab-links)。发现问题可以[提 issue](https://github.com/jy-ppp/tab-links/issues)。

## 许可证

[MIT](LICENSE) · [更新记录](CHANGELOG.md)
