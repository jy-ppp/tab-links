import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const playwrightPath = process.argv[2] ?? join(homedir(), 'Desktop/codex/Claude-onboarding/tools/node_modules/playwright-core');
const { chromium } = createRequire(import.meta.url)(resolve(playwrightPath));

const root = new URL('../', import.meta.url);
const origin = 'https://tab-links.test';
const outputDir = new URL('store/images/', root);
const screenshotSize = { width: 1280, height: 800 };
const promoImages = [
  ['small', 'promo-small.png', 440, 280],
  ['large', 'promo-large.png', 1400, 560],
  ['social', 'github-social-preview.png', 1280, 640],
];
const screenshots = {
  en: {
    copy: ['Copy tab URLs in three scopes', 'Choose selected tabs, the current window, or all windows.'],
    open: ['Open a batch of URLs at once', 'Paste a list and choose Open all.'],
    menu: ['Copy from the webpage menu', 'Right-click in the webpage and choose a scope.'],
    dark: ['Use Tab Links in dark mode', 'The popup follows your system’s appearance.'],
    privacy: ['Four permissions for local processing', 'No clipboard reads. Zero network requests.', [
      ['tabs', 'Get tab URLs'], ['contextMenus', 'Add copy choices'],
      ['clipboardWrite', 'Write the copied list'], ['offscreen', 'Copy in the background'],
    ]],
  },
  zh_CN: {
    copy: ['批量复制\n标签页网址', '选中的标签页、当前窗口或所有窗口。'],
    open: ['一次打开一批网址', '粘贴网址列表，再点「全部打开」。'],
    menu: ['在网页里右键复制', '在网页内容区点右键，再选择复制范围。'],
    dark: ['跟随系统\n切换深色模式', '把系统外观设为深色，弹窗会自动切换。'],
    privacy: ['四项权限，\n网址只在本机处理', '不读剪贴板，扩展发起的网络请求为零。', [
      ['tabs', '获取标签页网址'], ['contextMenus', '提供右键复制选项'],
      ['clipboardWrite', '写入剪贴板'], ['offscreen', '在后台执行复制'],
    ]],
  },
};

const assetSources = [
  ['/', ['tools/store-art.html', 'text/html']],
  ['/popup.html', ['popup.html', 'text/html']],
  ['/popup.css', ['popup.css', 'text/css']],
  ['/popup.js', ['popup.js', 'text/javascript']],
  ['/urls.js', ['urls.js', 'text/javascript']],
  ['/icons/icon-128.svg', ['icons/icon-128.svg', 'image/svg+xml']],
];

const languageTags = { en: 'en', zh_CN: 'zh-CN' };
const exampleUrls = [
  'https://example.com/docs',
  'https://example.org/research',
  'example.net/resources',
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
  };
}

async function renderScreenshot(page, locale, shot, messages) {
  const language = languageTags[locale];
  const [heading, subtitle, permissions] = screenshots[locale][shot];
  const translate = key => messages[key].message;
  await page.evaluate(({ language, shot, heading, subtitle, brand, menu, permissions }) => {
    document.documentElement.lang = language;
    document.body.append(document.querySelector('#screenshot').content.cloneNode(true));
    document.querySelector('h1').textContent = heading;
    document.querySelector('.copy > p').textContent = subtitle;
    document.querySelector('.brand span').textContent = brand;
    const panel = document.querySelector('.panel');
    if (shot === 'dark') panel.classList.add('dark');
    const iframe = document.querySelector('iframe');
    iframe.title = brand;
    iframe.src = '/popup.html';
    if (menu) {
      const card = document.createElement('div');
      card.className = 'menu';
      for (const [index, text] of menu.entries()) {
        const item = document.createElement(index === 0 ? 'strong' : index === 4 ? 'small' : 'div');
        item.textContent = text;
        card.append(item);
      }
      document.querySelector('.copy').append(card);
    }
    if (permissions) {
      const list = document.createElement('dl');
      list.className = 'permissions';
      for (const [permission, use] of permissions) {
        const row = document.createElement('div');
        const term = document.createElement('dt');
        const description = document.createElement('dd');
        term.textContent = permission;
        description.textContent = use;
        row.append(term, description);
        list.append(row);
      }
      document.querySelector('.copy').append(list);
    }
  }, {
    language, shot, heading, subtitle, brand: translate('extensionShortName'), permissions,
    menu: shot === 'menu' ? [
      translate('copyHeading'), translate('menuSelected').replace('$COUNT$', '3'),
      translate('scopeWindow'), translate('scopeAll'),
      locale === 'en' ? 'Webpage menu illustration' : '网页右键菜单示意',
    ] : undefined,
  });
  await preparePopup(page, shot, translate('linksFound'));
}

async function preparePopup(page, shot, linksFoundMessage) {
  const popup = page.frameLocator('iframe');
  await popup.locator('#copy-all:enabled').waitFor();
  if (shot === 'copy') await popup.locator('#copy-selected').focus();
  if (shot === 'open' || shot === 'dark') {
    const count = String(exampleUrls.length);
    await popup.locator('#urls').fill(exampleUrls.join('\n'));
    assert.equal(await popup.locator('#recognized').textContent(), linksFoundMessage.replace('$COUNT$', count));
    if (shot === 'dark') await popup.locator('#new-window').check();
  }
  const contentHeight = await popup.locator('body').evaluate(async body => {
    await document.fonts.ready;
    return body.offsetHeight;
  });
  await page.locator('iframe').evaluate((frame, height) => {
    frame.style.height = `${height}px`;
    const scale = new DOMMatrix(getComputedStyle(frame).transform).a;
    frame.parentElement.style.width = `${360 * scale}px`;
    frame.parentElement.style.height = `${height * scale}px`;
  }, contentHeight);
}

async function assertLayout(page, filename) {
  const problems = await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(image => image.decode()));
    const problems = [];
    const art = document.querySelector('main').getBoundingClientRect();
    const intersects = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
    const within = (a, b) => a.left >= b.left - 1 && a.top >= b.top - 1 && a.right <= b.right + 1 && a.bottom <= b.bottom + 1;

    const luminance = color => {
      const channels = color.match(/\d+(?:\.\d+)?/g).slice(0, 3).map(Number);
      return channels.reduce((sum, value, i) => {
        const srgb = value / 255;
        const linear = srgb <= .04045 ? srgb / 12.92 : ((srgb + .055) / 1.055) ** 2.4;
        return sum + linear * [.2126, .7152, .0722][i];
      }, 0);
    };

    for (const element of document.querySelectorAll('h1, p, .brand span, .menu strong, .menu div, .menu small, dt, dd')) {
      const range = document.createRange();
      range.selectNodeContents(element);
      const style = getComputedStyle(element);
      const hasHorizontalOverflow = style.display !== 'inline' && element.scrollWidth > element.clientWidth + 1;
      if (!within(range.getBoundingClientRect(), art) || hasHorizontalOverflow) {
        problems.push(`overflow: ${element.textContent}`);
      }
      const foreground = luminance(style.color);
      let background = element;
      while (getComputedStyle(background).backgroundColor === 'rgba(0, 0, 0, 0)') background = background.parentElement;
      const surface = luminance(getComputedStyle(background).backgroundColor);
      const ratio = (Math.max(foreground, surface) + .05) / (Math.min(foreground, surface) + .05);
      if (ratio < 4.5) problems.push(`contrast: ${element.textContent} (${ratio})`);
    }

    const copy = document.querySelector('.copy')?.getBoundingClientRect();
    const panel = document.querySelector('.panel')?.getBoundingClientRect();
    const popup = document.querySelector('iframe');
    if (popup && (intersects(copy, panel) || !within(popup.getBoundingClientRect(), panel))) problems.push('overlapping panels');
    if (popup && popup.contentDocument.body.scrollWidth > 360) problems.push('popup overflow');
    if (popup && (parseFloat(getComputedStyle(document.querySelector('h1')).fontSize) < 56 || parseFloat(getComputedStyle(document.querySelector('p')).fontSize) < 28)) {
      problems.push('screenshot typography too small');
    }
    return problems;
  });
  assert.deepEqual(problems, [], filename);
}

async function savePng(page, filename, { width, height }) {
  await assertLayout(page, filename);
  const png = await page.screenshot({ path: fileURLToPath(new URL(filename, outputDir)), animations: 'disabled' });
  assert.equal(png.subarray(12, 16).toString(), 'IHDR', filename);
  assert.equal(png.readUInt32BE(16), width, filename);
  assert.equal(png.readUInt32BE(20), height, filename);
  assert.equal(png.readUInt8(25), 2, `${filename} must be RGB without alpha`);
  console.log(`${filename} ${width}×${height} RGB`);
}

const assets = new Map();
for (const [path, [file, contentType]] of assetSources) {
  assets.set(path, { body: await readFile(new URL(file, root)), contentType });
}

const executablePath = process.env.TAB_LINKS_CHROMIUM_EXECUTABLE;
const browser = await chromium.launch({
  channel: 'chromium', headless: true,
  // The headless shell can use one process inside the macOS sandbox.
  ...(executablePath && { executablePath, args: ['--single-process', '--in-process-gpu'] }),
});

try {
  await mkdir(outputDir, { recursive: true });
  const context = await browser.newContext({ deviceScaleFactor: 1, reducedMotion: 'reduce' });
  await context.route('**/*', async route => {
    const url = new URL(route.request().url());
    const asset = url.origin === origin && assets.get(url.pathname);
    if (asset) await route.fulfill(asset);
    else await route.abort();
  });

  for (const locale of Object.keys(screenshots)) {
    const messages = JSON.parse(await readFile(new URL(`_locales/${locale}/messages.json`, root), 'utf8'));
    for (const [index, shot] of Object.keys(screenshots[locale]).entries()) {
      const page = await context.newPage();
      await page.setViewportSize(screenshotSize);
      await page.emulateMedia({ colorScheme: shot === 'dark' ? 'dark' : 'light' });
      await page.addInitScript(mockChrome, { messages, language: languageTags[locale] });
      await page.goto(origin);
      await renderScreenshot(page, locale, shot, messages);
      await savePng(page, `${locale}-${index + 1}-${shot}.png`, screenshotSize);
      await page.close();
    }
  }

  for (const [kind, filename, width, height] of promoImages) {
    const page = await context.newPage();
    const size = { width, height };
    await page.setViewportSize(size);
    await page.goto(origin);
    await page.evaluate(kind => {
      document.body.append(document.querySelector('#promo').content.cloneNode(true));
      document.querySelector('main').classList.add(kind);
    }, kind);
    await savePng(page, filename, size);
    await page.close();
  }
} finally {
  await browser.close();
}
