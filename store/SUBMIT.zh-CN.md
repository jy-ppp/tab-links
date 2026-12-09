# Tab Links 首次提交 Chrome 网上应用店

按下面的顺序操作。默认用英语作为商店主语言，填齐 16 种长描述，公开、免费、全地区发行。Google 登录后的控件或计数器如与公开文档有差异，以你的后台为准。

## 1. 注册开发者账号

1. 选一个长期使用、能及时收信的 Google 账号。注册邮箱创建后不能直接更换。先启用 **2-Step Verification**（两步验证，发布必需）。 [注册说明](https://developer.chrome.com/docs/webstore/register) · [开发者政策](https://developer.chrome.com/docs/webstore/program-policies/policies#2-step-verification)
2. 打开 **Chrome Web Store Developer Dashboard**，接受开发者协议和政策，支付一次性注册费。可按 **US$5** 预估，Google 的注册文档只确认一次性收费，实付金额和币种看 Google 付款页面。 [开发者后台](https://chrome.google.com/webstore/devconsole) · [注册说明](https://developer.chrome.com/docs/webstore/register) · [US$5 的 Google 社区记录](https://support.google.com/chrome/thread/469156095/issue-with-payment-completion-in-google-chrome-webstore?hl=en)
3. 在 **Account**（账号）填 **Publisher name**（公开显示的发布者名）和 **Contact email**（公开联系邮箱，必填）。点 **Add email** / **Verify email**，打开 Google 发来的验证链接。后台通知仍发给注册账号。**Physical address**（实体地址）按后台要求填写。**Trusted tester accounts**（受信测试账号）首发公开可留空。邮件通知里可启用审核和上架提醒。 [账号设置](https://developer.chrome.com/docs/webstore/set-up-account) · [发布通知](https://developer.chrome.com/docs/webstore/publish)
4. 如实选择 **Trader** 或 **Non-Trader**。所有开发者都需申报，选择 Trader 时按提示提供法定姓名、地址、电话并完成验证。免费也要按实际用途判断。 [Trader 验证 FAQ](https://developer.chrome.com/docs/webstore/program-policies/trader-verification-faq)

## 2. 上传 ZIP

1. 在 **Items**（项目）点 **Add new item**，再点 **Choose file**，选 [tab-links-1.0.0.zip](../dist/tab-links-1.0.0.zip)，点 **Upload**。ZIP 上限 2 GB，本包是 32,919 字节，根目录直接有 manifest.json。 [发布流程](https://developer.chrome.com/docs/webstore/publish#upload-your-item) · [打包要求](https://developer.chrome.com/docs/webstore/prepare)
2. 在 **Package**（扩展包）核对版本 **1.0.0**。如后台提供 **Verified CRX Uploads**，本次保留默认设置。以后改运行文件需递增版本号，再用 **Upload New Package**。只改商店文案可在后台编辑。 [更新扩展](https://developer.chrome.com/docs/webstore/update)

如果 ZIP 不在 dist/，在仓库根目录运行：

```sh
node tools/package.mjs
node tools/check-release.mjs
```

## 3. 填 Store listing（商店页面）

先填 **Product details**（产品详情）：

| 后台英文 | 中文解释 | 本次填法 |
| --- | --- | --- |
| Title / Summary | 标题、短描述 | 来自 ZIP 的本地化 manifest。用 [en.md](listing/en.md) 的前两段核对，不需要再粘贴。标题最多 75 字符，短描述是纯文本，最多 132 字符。 |
| Description | 面向用户的长描述，必填 | 复制 [en.md](listing/en.md) 第三段里的纯文本代码块正文。 |
| Category | 类别，必填 | 选 **Workflow & Planning**。批量整理和重新打开标签页属于工作流程工具。**Tools** 是兜底类别。 |
| Language | 主语言，以及当前编辑的语言 | 主语言选 **English**。一开始确认当前编辑的是英语，其余语言见第 4 步。 |

[商店字段](https://developer.chrome.com/docs/webstore/cws-dashboard-listing#product-details) · [标题](https://developer.chrome.com/docs/extensions/reference/manifest/name) · [短描述](https://developer.chrome.com/docs/extensions/reference/manifest/description) · [类别](https://developer.chrome.com/docs/webstore/best-practices#choose-your-extensions-category-well) · [文案要求](https://developer.chrome.com/docs/webstore/program-policies/listing-requirements)

再填 **Graphic assets**（图片和视频）：

| 后台英文 | 中文解释 | 本次填法 |
| --- | --- | --- |
| Store icon | 商店图标，必需 | 128×128 PNG。包里已包含 [icon-128.png](../extension/icons/icon-128.png)，图案 96×96、四边各有 16 px 透明留白。若后台出现上传位，选同一文件。 |
| Screenshots / Global screenshots | 通用截图，至少 1 张，最多 5 张 | 按顺序用 [en-1-copy.png](images/en-1-copy.png)、[en-2-open.png](images/en-2-open.png)、[en-4-dark.png](images/en-4-dark.png)。官方尺寸为 1280×800 或 640×400，直角、满幅。现有截图都是 1280×800 的 24 位 RGB PNG，无透明通道。 |
| Small promo tile | 小宣传图，可选 | [promo-small.png](images/promo-small.png)，440×280，PNG 或 JPEG。 |
| Marquee promo tile | 横幅宣传图，可选 | [promo-large.png](images/promo-large.png)，1400×560，PNG 或 JPEG。两种宣传图在后台共用，不能分语言上传。 |
| Promo video / Localized promo video | 通用视频或分语言视频，可选 | 留空。有视频时填 YouTube 链接。 |

推荐用三张实际弹窗图做首发截图。目录里的 3-menu 是标注过的菜单示意图，5-privacy 是权限说明图，github-social-preview.png 用于 GitHub。 [图片规范](https://developer.chrome.com/docs/webstore/images) · [宣传素材字段](https://developer.chrome.com/docs/webstore/cws-dashboard-listing#graphic-assets) · [实际界面截图要求](https://developer.chrome.com/docs/webstore/best-listing)

最后填 **Additional fields**（附加项）：

| 后台英文 | 本次填法 |
| --- | --- |
| Official URL | 可留空。此处下拉框只列经过 Google Search Console 验证、归你所有的网站。 |
| Homepage URL | 填 `https://github.com/jy-ppp/tab-links`。 |
| Support URL | GitHub Issues 已开启且退出登录后能打开时填 `https://github.com/jy-ppp/tab-links/issues`，否则留空并使用商店的支持入口。 |
| Mature content | 关闭。 |

[附加字段和内容分级](https://developer.chrome.com/docs/webstore/cws-dashboard-listing#additional-fields)

## 4. 粘贴 16 种语言的长描述

1. 包中的 `_locales/<语言>/messages.json` 决定标题、短描述和扩展界面文字。商店的 **Description** 要在 **Store listing** 顶部语言下拉框里逐个粘贴。每份 [listing/](listing/) 文件只复制第三段里的代码块正文。
2. 先填英语和简体中文，确定图和文案都显示正确。再填繁体中文及其余 13 种。每填完一种先保存，再切到下一种。简体中文的 **Localized screenshots** 依次上传 [zh_CN-1-copy.png](images/zh_CN-1-copy.png)、[zh_CN-2-open.png](images/zh_CN-2-open.png)、[zh_CN-4-dark.png](images/zh_CN-4-dark.png)。其余语言用通用截图。
3. 官方确认上架后可编辑商店文案。没查到官方承诺只填一部分语言就能通过首次提交校验，也没查到缺失的长描述会怎样回退。想一次填完就先补齐 16 种。若要先交少量语言，先在你的后台确认 **Submit for Review** 是否通过字段校验，之后可从同一条目的 **Store listing** 补填。 [语言和图的设置](https://developer.chrome.com/docs/webstore/cws-dashboard-listing#localize-your-listing) · [商店展示顺序](https://developer.chrome.com/docs/webstore/cws-dashboard-listing#order-of-graphic-assets) · [更新商店文案](https://developer.chrome.com/docs/webstore/update#update-the-listing-metadata)

| 语言 | 对应文件 | 语言 | 对应文件 |
| --- | --- | --- | --- |
| 英语 English | [en.md](listing/en.md) | 简体中文 Chinese (Simplified) | [zh_CN.md](listing/zh_CN.md) |
| 繁体中文 Chinese (Traditional) | [zh_TW.md](listing/zh_TW.md) | 德语 German | [de.md](listing/de.md) |
| 西班牙语 Spanish | [es.md](listing/es.md) | 法语 French | [fr.md](listing/fr.md) |
| 印度尼西亚语 Indonesian | [id.md](listing/id.md) | 意大利语 Italian | [it.md](listing/it.md) |
| 日语 Japanese | [ja.md](listing/ja.md) | 韩语 Korean | [ko.md](listing/ko.md) |
| 荷兰语 Dutch | [nl.md](listing/nl.md) | 波兰语 Polish | [pl.md](listing/pl.md) |
| 巴西葡萄牙语 Portuguese (Brazil) | [pt_BR.md](listing/pt_BR.md) | 俄语 Russian | [ru.md](listing/ru.md) |
| 土耳其语 Turkish | [tr.md](listing/tr.md) | 越南语 Vietnamese | [vi.md](listing/vi.md) |

## 5. 填 Privacy practices（隐私披露）

| 后台英文 | 本次填法 |
| --- | --- |
| Single purpose description | 粘贴 [单一用途](submission.md#single-purpose-description)。 |
| Permission justification | 逐项粘贴 [tabs](submission.md#tabs-justification)、[contextMenus](submission.md#contextmenus-justification)、[clipboardWrite](submission.md#clipboardwrite-justification)、[offscreen](submission.md#offscreen-justification)。 |
| Are you using remote code? | 选 **No, I am not using remote code.** 理由栏留空。 |
| Data usage | 数据类型建议勾 **Web history**，其余八项按[数据分类表](submission.md#data-usage)留空。Chrome 的数据政策将网址列为浏览活动，也要求披露本机处理。扩展读取的是当前打开的标签页网址，开发者收不到这些网址，扩展也没有访问 Chrome 的浏览历史数据库。 |
| Data use certifications | 三项声明全勾。对应不销售或违规转移数据、不为单一用途以外的目的使用或转移数据、不用于信用评估或借贷。 |
| Privacy policy URL | 先由你把更新后的 [PRIVACY.md](../PRIVACY.md) 发布到公开仓库，确认退出 GitHub 后能看到带 **Limited Use** 声明的版本，再粘贴下方网址。 |

```text
https://github.com/jy-ppp/tab-links/blob/main/PRIVACY.md
```

[隐私后台字段](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) · [本机处理也应披露](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq) · [隐私政策](https://developer.chrome.com/docs/webstore/program-policies/privacy) · [Limited Use](https://developer.chrome.com/docs/webstore/program-policies/limited-use) · [远程代码](https://developer.chrome.com/docs/extensions/develop/migrate/remote-hosted-code)

## 6. 填 Distribution 和 Test instructions

1. **Distribution**（分发）里的 **Visibility** 选 **Public**，**Distribution** 的地理范围选 **All regions**。需要限制国家时可单独调整。**Unlisted** 只有拿到链接的人能发现条目，**Private** 只供指定人安装。三种可见性都要审核。若你的后台显示付费或应用内购买字段，选免费、无应用内购买。 [分发设置](https://developer.chrome.com/docs/webstore/cws-dashboard-distribution) · [发布文档对付费字段的说明](https://developer.chrome.com/docs/webstore/publish#fill-out-information-about-your-item)
2. **Test instructions**（给审核员的测试说明）是可选页。**Username** 和 **Password** 留空。若想提供操作步骤，把 [测试稿](submission.md#test-instructions)填入 **Additional instructions**，其中说明无需登录，并覆盖复制、右键命令和批量打开。公开文档的文字未列数值限制，官方截图的转录显示账号和密码各 100 字符，附加说明 500 字符。本稿不到 500 字符，以输入框计数为准。 [官方测试说明](https://developer.chrome.com/docs/webstore/cws-dashboard-test-instructions) · [官方截图的转录](https://extensionlaunch.com/blog/chrome-web-store-test-instructions)

## 7. 提交并看审核结果

1. 回到条目点 **Submit for Review**。若想审过即发布，保留确认弹窗的自动发布选项。若想先审核再手动发布，取消勾选，审核通过后在 **30 天内**手动发布，逾期会退回草稿。 [提交和延后发布](https://developer.chrome.com/docs/webstore/publish#submit-your-item)
2. 一般几天，可能要几周。超过三周仍待审，可找 Google 开发者支持。若被退回，先读审核邮件及条目详情中的政策依据。收到拒绝后可在原条目修正并重提。有证据表明判定有误时，用条目内的 **Appeal** 并给出对应代码或复现步骤。 [审核流程](https://developer.chrome.com/docs/webstore/review-process) · [支持入口](https://support.google.com/chrome_webstore/contact/one_stop_support)

| 常见退回原因 | 本条目怎么处理 |
| --- | --- |
| 权限过宽或理由不清 | 对照下面的四项代码位置，把理由对应到可操作的复制场景。仅修文案时在后台改，确实要改权限时更新 ZIP 并重新检查。 |
| 隐私政策打不开或披露矛盾 | 退出 GitHub 检查公开政策页，使后台、政策、商店描述和代码对同一数据用途的说法一致。 |
| 名称、截图或类别误导，或有关键词堆叠 | 用当前 ZIP 的标题和短描述校对，上传当前弹窗图，移除无关词、外部品牌和无法证实的排名。 |
| 远程代码或难以审查 | 使用本次验过的 ZIP；根据具体提示检查 JS 和 HTML，补充代码位置。 |
| 功能无法验证 | 用两张普通网页试复制和批量打开，并提供第 6 步的无登录测试稿。 |

[违规排查](https://developer.chrome.com/docs/webstore/troubleshooting) · [完整开发者政策](https://developer.chrome.com/docs/webstore/program-policies/policies)

## 8. 上架后

把实际商店链接填回 [README.md](../README.md) 和 [README.zh-CN.md](../README.zh-CN.md) 中的 `CHROME_WEB_STORE_URL` 位置，去掉「即将上线」及占位注释。项目已有公开源代码仓库，仓库里有 [MIT LICENSE](../LICENSE)，短描述中的「开源」有对应源码与许可证。 [项目仓库](https://github.com/jy-ppp/tab-links)

## 提交前你要确认的选择

- 归属的 Google 账号、公开的 **Publisher name**、公开联系邮箱。邮箱验证是必需步骤。
- **Trader / Non-Trader** 和后台按你的情况要求的验证资料。
- 默认 **Public / All regions / 免费 / 无应用内购买**。类别建议 **Workflow & Planning**，**Tools** 可作为备选。确认是否需要审过立即发布。
- 你负责把新版隐私政策发布到公开网址、验证可匿名访问，然后上传 ZIP，粘贴字段并提交。

## 本次核验依据

| 检查项 | 结果 |
| --- | --- |
| manifest | MV3，版本 1.0.0 合法。`default_locale=en` 对应 `_locales/en`。短名不超过推荐的 12 字符。Chrome 116 是背景脚本调用 `runtime.getContexts()` 所需的最低版本。 [manifest 字段](https://developer.chrome.com/docs/extensions/reference/manifest) · [版本格式](https://developer.chrome.com/docs/extensions/reference/manifest/version) · [默认语言](https://developer.chrome.com/docs/extensions/reference/manifest/default-locale) · [短名](https://developer.chrome.com/docs/extensions/reference/manifest/short-name) · [Chrome 116 依据](https://developer.chrome.com/docs/extensions/reference/api/offscreen#before_chrome_116_check_if_an_offscreen_document_is_open) |
| tabs | [popup.js 第 38 行](https://github.com/jy-ppp/tab-links/blob/a6bc001b3940bd08ab5e1b4b9d9b59f6ee560f12/extension/popup.js#L38) 和 [background.js 第 79 行](https://github.com/jy-ppp/tab-links/blob/a6bc001b3940bd08ab5e1b4b9d9b59f6ee560f12/extension/background.js#L79) 分范围取标签页，[urls.js 第 77 行](https://github.com/jy-ppp/tab-links/blob/a6bc001b3940bd08ab5e1b4b9d9b59f6ee560f12/extension/urls.js#L77) 读取 `url` / `pendingUrl`。仅给 `activeTab` 无法拿到所有窗口和非活动标签页的 URL。 [Tabs 权限](https://developer.chrome.com/docs/extensions/reference/api/tabs#permissions) |
| contextMenus | [background.js 第 20 行](https://github.com/jy-ppp/tab-links/blob/a6bc001b3940bd08ab5e1b4b9d9b59f6ee560f12/extension/background.js#L20) 创建菜单，[第 128 行](https://github.com/jy-ppp/tab-links/blob/a6bc001b3940bd08ab5e1b4b9d9b59f6ee560f12/extension/background.js#L128) 注册网页、图标和支持时启用的标签栏菜单。 [Context menus API](https://developer.chrome.com/docs/extensions/reference/api/contextMenus) |
| clipboardWrite | [popup.js 第 71 行](https://github.com/jy-ppp/tab-links/blob/a6bc001b3940bd08ab5e1b4b9d9b59f6ee560f12/extension/popup.js#L71) 写剪贴板，[offscreen.js 第 9 行](https://github.com/jy-ppp/tab-links/blob/a6bc001b3940bd08ab5e1b4b9d9b59f6ee560f12/extension/offscreen.js#L9) 为菜单或快捷键完成后台复制。 [权限列表](https://developer.chrome.com/docs/extensions/reference/permissions-list) |
| offscreen | [background.js 第 64 行](https://github.com/jy-ppp/tab-links/blob/a6bc001b3940bd08ab5e1b4b9d9b59f6ee560f12/extension/background.js#L64) 创建打包的隐藏页执行剪贴板操作，[第 75 行](https://github.com/jy-ppp/tab-links/blob/a6bc001b3940bd08ab5e1b4b9d9b59f6ee560f12/extension/background.js#L75) 关闭。 [Offscreen API](https://developer.chrome.com/docs/extensions/reference/api/offscreen) |
| ZIP 与代码 | 28 个运行文件，自动检查 ZIP 与源码逐文件相同。HTML 加载本地 JS，检查未发现 eval、Function 构造器、远程脚本、fetch、XMLHttpRequest 或 WebSocket。选中「全部打开」时由 Chrome 正常导航。 [上传 ZIP](https://developer.chrome.com/docs/webstore/publish#upload-your-item) · [MV3 代码要求](https://developer.chrome.com/docs/webstore/program-policies/mv3-requirements) |
| 16 份文案 | 标题与短描述逐字匹配，最长分别为 65 和 129 字符。纯文本长描述为 533 到 1,682 字符，核查未见无关关键词或虚构排名。 [商店文案政策](https://developer.chrome.com/docs/webstore/program-policies/listing-requirements) |
| 图片 | 4 个图标尺寸正确。10 张英简中截图图件及两张宣传图均为无透明的 RGB PNG。菜单示意图写的是「复制选中的标签页链接」和「Copy selected tab URLs」，简中弹窗范围名为「选中的标签页」。 [图片要求](https://developer.chrome.com/docs/webstore/images) |

### 官方资料未写清的项

- **字段长度**。查了 [Store listing](https://developer.chrome.com/docs/webstore/cws-dashboard-listing)、[Privacy practices](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) 和 [Test instructions](https://developer.chrome.com/docs/webstore/cws-dashboard-test-instructions)。公开文字未列长描述、隐私说明、各权限理由和 URL 的确切字符上限。隐私说明与理由各低于 250 字符，长描述为纯文本。测试字段的已知计数见第 6 步。实际以界面计数和保存结果为准。
- **语言**。官方说明逐语言填写以及后续编辑，未在 [Store listing](https://developer.chrome.com/docs/webstore/cws-dashboard-listing#localize-your-listing) 或 [Publish](https://developer.chrome.com/docs/webstore/publish) 说明多语言包只填部分长描述时的首次提交校验和回退规则。
- **付费字段**。[Publish](https://developer.chrome.com/docs/webstore/publish) 和 [Update](https://developer.chrome.com/docs/webstore/update) 摘要提到付费或应用内购买，[Distribution](https://developer.chrome.com/docs/webstore/cws-dashboard-distribution) 的专页只细讲可见性与地区。未核实当前账号是否会显示该字段及确切标签。
- **本机浏览活动的勾选**。[User Data FAQ](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq) 要求披露本机处理，[Privacy practices](https://developer.chrome.com/docs/webstore/cws-dashboard-privacy) 用「collects」介绍分类框，两页都没给仅瞬时处理当前标签页 URL 的字段示例。第 5 步按披露范围较完整的填法勾 Web history，并在政策说明处理范围。
- **额外同意界面**。[User Data FAQ 第 10 节](https://developer.chrome.com/docs/webstore/program-policies/user-data-faq) 说显著告知和同意应在产品内完成，[违规排查的显著告知章节](https://developer.chrome.com/docs/webstore/troubleshooting#user-data-policy-prominent-disclosure) 又把商店的显著告知列为一种满足方式。没有找到对本条目这种仅在本机处理 URL 的明确例子。当前在商店首段说明数据用途，在后台和政策页完整披露。是否需要单独同意界面待实际审核确认。
- **实时账号和远端访问**。没有登录后台核对账号专属 UI。当前环境从 GitHub 网页、GitHub API 和 Raw 页面未能匿名读取目标仓库，已核对本地 `origin/main` 中的源码、MIT 许可证和隐私文件。提交前请用退出登录的窗口打开实际隐私链接，确保显示的是新版。
