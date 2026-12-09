import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

const playwrightPath = process.argv[2] ?? join(homedir(), 'Desktop/codex/Claude-onboarding/tools/node_modules/playwright-core');
const { chromium } = createRequire(import.meta.url)(resolve(playwrightPath));

const root = new URL('../', import.meta.url);
const extension = new URL('extension/', root);
const origin = 'https://tab-links.test';
const storeImages = new URL('store/images/', root);
const docsImages = new URL('docs/', root);
const screenshotSize = { width: 1280, height: 800 };
const popupSize = { width: 1600, height: 820 };
const promoImages = [
  ['small', 'promo-small.png', 440, 280],
  ['large', 'promo-large.png', 1400, 560],
  ['social', 'github-social-preview.png', 1280, 640],
];
const screenshots = {
  en: {
    language: 'en',
    readme: 'popup.png',
    copy: ['Copy just the\ntabs you need', 'Choose selected tabs, the current window, or all windows.'],
    open: ['Open many\nlinks at once', 'Paste a list of URLs into the popup and choose Open all.'],
    menu: ['Copy from the tab strip', 'Select several tabs, then right-click a selected tab.'],
    dark: ['Use Tab Links\nin dark mode', 'The popup follows your system’s appearance.'],
    privacy: ['Four permissions. Local processing.', 'Open source. No clipboard reads. 0 network requests.'],
    permissions: [
      ['tabs', 'Read URLs from open tabs'],
      ['contextMenus', 'Add right-click copy commands'],
      ['clipboardWrite', 'Write the copied links'],
      ['offscreen', 'Write to the clipboard in the background'],
    ],
    menuItems: ['Close', 'Close other tabs', 'Close tabs to the right'],
    tabs: ['Docs', 'Notes', 'Research', 'Inbox'],
    illustration: 'Illustration',
  },
  zh_CN: {
    language: 'zh-CN',
    readme: 'popup.zh-CN.png',
    copy: ['按范围复制\n标签页网址', '选中的标签页、当前窗口或所有窗口。'],
    open: ['一次打开\n多个网址', '粘贴网址列表，再点「全部打开」。'],
    menu: ['在标签栏\n右键复制', '选中多个标签页，再右键点击其中一个。'],
    dark: ['弹窗跟随系统\n切换深色模式', '系统设为深色外观时，弹窗也会切换。'],
    privacy: ['四项权限，\n网址在本机处理', '开源，不读剪贴板，扩展网络请求为 0。'],
    permissions: [
      ['tabs', '获取已打开的标签页网址'],
      ['contextMenus', '添加右键复制命令'],
      ['clipboardWrite', '把复制的链接写入剪贴板'],
      ['offscreen', '在后台写入剪贴板'],
    ],
    menuItems: ['关闭', '关闭其他标签页', '关闭右侧标签页'],
    tabs: ['文档', '笔记', '资料', '收件箱'],
    illustration: '示意图',
  },
};

const assetSources = [
  ['/', [new URL('tools/store-art.html', root), 'text/html']],
  ['/popup.html', [new URL('popup.html', extension), 'text/html']],
  ['/popup.css', [new URL('popup.css', extension), 'text/css']],
  ['/popup.js', [new URL('popup.js', extension), 'text/javascript']],
  ['/urls.js', [new URL('urls.js', extension), 'text/javascript']],
  ['/icons/icon-128.svg', [new URL('icons/icon-128.svg', extension), 'image/svg+xml']],
];
const exampleUrls = [
  'https://example.com/docs',
  'https://example.org/research',
  'https://example.net/resources',
  'https://example.com/guides',
  'https://example.org/notes',
  'https://example.net/archive',
];

function mockChrome({ messages, language }) {
  if (location.pathname !== '/popup.html') return;
  const tabs = Array.from({ length: 28 }, (_, index) => ({
    windowId: index < 12 ? 1 : 2, index, highlighted: index < 3,
    url: `https://example.com/page-${index + 1}`,
  }));
  const event = { addListener() {} };
  window.chrome = {
    i18n: {
      getUILanguage: () => language,
      getMessage(key, substitutions) {
        const { message, placeholders } = messages[key];
        return message.replace(/\$([A-Z]+)\$/g, (_, name) => {
          const position = Number(placeholders[name].content.slice(1)) - 1;
          return [substitutions].flat()[position];
        });
      },
    },
    tabs: {
      query: async () => tabs, onHighlighted: event, onCreated: event,
      onRemoved: event, onAttached: event, onDetached: event,
    },
    windows: { getCurrent: async () => ({ id: 1 }) },
    runtime: { sendMessage: async () => {} },
  };
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: async text => { window.copiedText = text; } },
  });
}

async function startPage(context, size, locale, theme = 'light') {
  const page = await context.newPage();
  await page.setViewportSize(size);
  await page.emulateMedia({ colorScheme: theme });
  await page.addInitScript(mockChrome, { messages: locale.messages, language: locale.language });
  await page.goto(origin);
  await page.evaluate(language => { document.documentElement.lang = language; }, locale.language);
  return page;
}

async function renderArtwork(page, { template, style, heading, subtitle, brand, menu, permissions, popups = [] }) {
  await page.evaluate(({ template, style, heading, subtitle, brand, menu, permissions, popups }) => {
    const clone = id => document.getElementById(id).content.firstElementChild.cloneNode(true);
    const art = clone(template);
    art.classList.add(style);
    if (heading) {
      art.querySelector('h1').textContent = heading;
      art.querySelector('p').textContent = subtitle;
      art.querySelector('.brand span').textContent = brand;
    }
    if (menu) {
      const figure = clone('menu');
      figure.querySelector('figcaption').textContent = menu.illustration;
      figure.querySelectorAll('.tab-title').forEach((tab, index) => {
        tab.textContent = menu.tabs[index];
      });
      figure.querySelectorAll('.item span:last-child').forEach((item, index) => {
        item.textContent = menu.labels[index];
      });
      art.append(figure);
    }
    if (permissions) {
      const panel = document.createElement('section');
      panel.className = 'panel permissions';
      const list = document.createElement('dl');
      for (const [permission, use] of permissions) {
        const row = document.createElement('div');
        row.className = 'permission';
        const term = document.createElement('dt');
        term.textContent = permission;
        const description = document.createElement('dd');
        description.textContent = use;
        row.append(term, description);
        list.append(row);
      }
      panel.append(list);
      art.append(panel);
    }
    for (const theme of popups) {
      const frame = clone('popup');
      const iframe = frame.querySelector('iframe');
      iframe.classList.add(theme);
      iframe.src = '/popup.html';
      if (template === 'screenshot') {
        const panel = document.createElement('div');
        panel.className = 'panel';
        panel.append(frame);
        art.append(panel);
      } else {
        art.append(frame);
      }
    }
    document.body.append(art);
  }, { template, style, heading, subtitle, brand, menu, permissions, popups });
}

function menuFor(locale) {
  return {
    illustration: locale.illustration,
    labels: [locale.messages.tabMenuSelected.message, ...locale.menuItems],
    tabs: locale.tabs,
  };
}

async function preparePopup(page, theme, locale, expanded = false) {
  const iframe = page.locator(`iframe.${theme}`);
  const popup = iframe.contentFrame();
  await popup.locator('#copy-all:enabled').waitFor();
  assert.deepEqual(await popup.locator('.count-value').allTextContents(), ['3', '12', '28']);
  assert.equal(await popup.locator('body').evaluate(() => matchMedia('(prefers-color-scheme: dark)').matches), theme === 'dark');
  const urls = expanded ? exampleUrls : exampleUrls.slice(0, 3);
  const input = popup.locator('#urls');
  if (expanded) {
    await input.evaluate(field => {
      // This is the popup's normal resizable field, extended to show all six lines.
      field.style.blockSize = '126px';
    });
  }
  await input.fill(urls.join('\n'));
  const recognized = locale.messages.linksFound.message.replace('$COUNT$', String(urls.length));
  assert.equal(await popup.locator('#recognized').textContent(), recognized);
  assert.ok(await popup.locator('#open').isEnabled());
  await fitPopup(iframe);
}

async function fitPopup(iframe) {
  const popup = iframe.contentFrame();
  const contentHeight = await popup.locator('body').evaluate(async body => {
    await document.fonts.ready;
    return body.offsetHeight;
  });
  await iframe.evaluate((frame, height) => {
    frame.style.height = `${height}px`;
    const scale = new DOMMatrix(getComputedStyle(frame).transform).a;
    frame.parentElement.style.width = `${360 * scale}px`;
    frame.parentElement.style.height = `${height * scale}px`;
  }, contentHeight);
}

async function showCopyResult(page, locale) {
  const popup = page.frameLocator('iframe');
  const button = popup.locator('#copy-window');
  await button.click();
  await button.locator('.count.copied .copy-check').waitFor();
  assert.equal(await popup.locator('#copy-status').textContent(), locale.messages.copiedLinks.message.replace('$COUNT$', '12'));
  assert.equal(await button.evaluate(() => window.copiedText.split('\n').length), 12);
  await fitPopup(page.locator('iframe'));
  await page.mouse.move(0, 0);
}

async function renderReadmePopups(context, locale) {
  const previews = [];
  for (const theme of ['light', 'dark']) {
    const page = await startPage(context, popupSize, locale, theme);
    await renderArtwork(page, { template: 'empty', style: 'readme-pair', popups: [theme] });
    await preparePopup(page, theme, locale);
    await assertLayout(page, `${locale.readme} (${theme})`);
    const png = await page.locator('.popup-frame').screenshot({ animations: 'disabled' });
    previews.push(`data:image/png;base64,${png.toString('base64')}`);
    await page.close();
  }
  const page = await startPage(context, popupSize, locale);
  await renderArtwork(page, { template: 'empty', style: 'readme-pair' });
  await page.locator('main').evaluate((main, previews) => {
    for (const source of previews) {
      const preview = document.createElement('img');
      preview.className = 'popup-frame';
      preview.src = source;
      main.append(preview);
    }
  }, previews);
  await savePng(page, docsImages, locale.readme, popupSize);
  await page.close();
}

async function assertLayout(page, filename) {
  const problems = await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => image.decode()));
    const problems = [];
    const art = document.querySelector('main');
    const artBounds = art.getBoundingClientRect();
    const intersects = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    const within = (a, b) => a.left >= b.left - 1 && a.top >= b.top - 1 && a.right <= b.right + 1 && a.bottom <= b.bottom + 1;

    const luminance = channels => channels.slice(0, 3).reduce((sum, value, index) => {
      const srgb = value / 255;
      const linear = srgb <= .04045 ? srgb / 12.92 : ((srgb + .055) / 1.055) ** 2.4;
      return sum + linear * [.2126, .7152, .0722][index];
    }, 0);
    const channels = color => color.match(/\d+(?:\.\d+)?/g).map(Number);

    for (const element of art.querySelectorAll('h1, p, .brand span, .tab span, .tab-add, .item span, .address span, figcaption, dt, dd')) {
      if (!element.textContent.trim()) continue;
      const range = document.createRange();
      range.selectNodeContents(element);
      const style = getComputedStyle(element);
      const container = element.closest('.copy, .tab, .menu, .address, figure, .permissions, .promo-content') ?? art;
      const textBounds = range.getBoundingClientRect();
      const containerBounds = container.getBoundingClientRect();
      const hasHorizontalOverflow = style.display !== 'inline' && element.scrollWidth > element.clientWidth + 1;
      if (!within(textBounds, artBounds) || !within(textBounds, containerBounds) || hasHorizontalOverflow) {
        problems.push(`overflow: ${element.textContent} (text ${textBounds.width}×${textBounds.height} at ${textBounds.x},${textBounds.y}; container ${containerBounds.width}×${containerBounds.height} at ${containerBounds.x},${containerBounds.y}; scroll ${element.scrollWidth}/${element.clientWidth})`);
      }
      let background = element;
      let surface = channels(getComputedStyle(background).backgroundColor);
      while (surface[3] === 0) {
        background = background.parentElement;
        surface = channels(getComputedStyle(background).backgroundColor);
      }
      const foreground = luminance(channels(style.color));
      const backdrop = luminance(background.classList.contains('promo') ? [128, 183, 244] : surface);
      const ratio = (Math.max(foreground, backdrop) + .05) / (Math.min(foreground, backdrop) + .05);
      if (ratio < 4.5) problems.push(`contrast: ${element.textContent} (${ratio})`);
    }

    const blocks = [...art.children].map(child => child.getBoundingClientRect());
    for (const [index, block] of blocks.entries()) {
      if (!within(block, artBounds)) problems.push('artwork outside viewport');
      if (blocks.slice(index + 1).some(other => intersects(block, other))) problems.push('artwork panels overlap');
    }
    for (const popup of art.querySelectorAll('iframe')) {
      const body = popup.contentDocument.body;
      if (!within(popup.getBoundingClientRect(), popup.parentElement.getBoundingClientRect()) ||
          body.scrollWidth > popup.clientWidth || body.offsetHeight > popup.clientHeight) {
        problems.push('popup overflow');
      }
    }
    if (art.classList.contains('art') &&
        (parseFloat(getComputedStyle(art.querySelector('h1')).fontSize) < 56 ||
         parseFloat(getComputedStyle(art.querySelector('p')).fontSize) < 28)) {
      problems.push('screenshot typography too small');
    }
    return problems;
  });
  assert.deepEqual(problems, [], filename);
}

async function savePng(page, directory, filename, { width, height }) {
  await assertLayout(page, filename);
  const png = await page.screenshot({ animations: 'disabled' });
  assert.equal(png.subarray(12, 16).toString(), 'IHDR', filename);
  assert.equal(png.readUInt32BE(16), width, filename);
  assert.equal(png.readUInt32BE(20), height, filename);
  assert.equal(png.readUInt8(25), 2, `${filename} must be RGB without alpha`);
  await writeFile(new URL(filename, directory), png);
  console.log(`${filename} ${width}×${height} RGB`);
}

const assets = new Map();
for (const [path, [file, contentType]] of assetSources) {
  assets.set(path, { body: await readFile(file), contentType });
}
for (const [locale, artwork] of Object.entries(screenshots)) {
  artwork.messages = JSON.parse(await readFile(new URL(`_locales/${locale}/messages.json`, extension), 'utf8'));
}

const executablePath = process.env.TAB_LINKS_CHROMIUM_EXECUTABLE;
const browser = await chromium.launch({
  channel: 'chromium', headless: true,
  // The headless shell can use one process inside the macOS sandbox.
  ...(executablePath && { executablePath, args: ['--single-process', '--in-process-gpu'] }),
});

try {
  await Promise.all([mkdir(storeImages, { recursive: true }), mkdir(docsImages, { recursive: true })]);
  const context = await browser.newContext({ deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    const asset = url.origin === origin && assets.get(url.pathname);
    if (asset) await route.fulfill(asset);
    else await route.abort();
  });

  const shots = ['copy', 'open', 'menu', 'dark', 'privacy'];
  for (const [language, locale] of Object.entries(screenshots)) {
    for (const [index, shot] of shots.entries()) {
      const theme = shot === 'dark' ? 'dark' : 'light';
      const page = await startPage(context, screenshotSize, locale, theme);
      const [heading, subtitle] = locale[shot];
      const showPopup = shot !== 'menu' && shot !== 'privacy';
      await renderArtwork(page, {
        template: 'screenshot', style: `${shot}-art`, heading, subtitle,
        brand: locale.messages.extensionShortName.message,
        menu: shot === 'menu' ? menuFor(locale) : undefined,
        permissions: shot === 'privacy' ? locale.permissions : undefined,
        popups: showPopup ? [theme] : [],
      });
      if (showPopup) await preparePopup(page, theme, locale, shot === 'open');
      if (shot === 'copy') await showCopyResult(page, locale);
      await savePng(page, storeImages, `${language}-${index + 1}-${shot}.png`, screenshotSize);
      await page.close();
    }

    await renderReadmePopups(context, locale);
  }

  const menuSize = { width: 1200, height: 600 };
  const menuPage = await startPage(context, menuSize, screenshots.en);
  await renderArtwork(menuPage, { template: 'empty', style: 'readme-menu', menu: menuFor(screenshots.en) });
  await savePng(menuPage, docsImages, 'tab-menu.png', menuSize);
  await menuPage.close();

  for (const [kind, filename, width, height] of promoImages) {
    const size = { width, height };
    const page = await startPage(context, size, screenshots.en);
    await renderArtwork(page, { template: 'promo', style: kind, popups: kind === 'large' ? ['light'] : [] });
    if (kind === 'large') await preparePopup(page, 'light', screenshots.en);
    await savePng(page, storeImages, filename, size);
    await page.close();
  }
} finally {
  await browser.close();
}
