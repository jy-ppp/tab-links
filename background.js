import { tabsToText } from './urls.js';

const copyCommands = {
  'copy-selected': 'menuSelected',
  'copy-window': 'scopeWindow',
  'copy-all': 'scopeAll',
};
const pageContexts = ['page', 'frame', 'selection', 'link', 'image'];
const pagePatterns = ['*://*/*', 'file:///*'];
const webStore = /^https?:\/\/(?:chromewebstore\.google\.com(?:[/?#]|$)|chrome\.google\.com\/webstore(?:[/?#]|$))/i;
const offscreenPage = 'offscreen.html';

// Newer Chrome lets extensions add to the tab strip's right-click menu; older ones reject the value.
const tabMenus = Object.values(chrome.contextMenus.ContextType).includes('tab');
let menuRefresh = 0;
let copyQueue = Promise.resolve();
let badgeTimer;

function createMenus(prefix, placement) {
  const parentId = `${prefix}:copy`;
  chrome.contextMenus.create({ id: parentId, title: chrome.i18n.getMessage('copyHeading'), ...placement });
  for (const [command, message] of Object.entries(copyCommands)) {
    const title = chrome.i18n.getMessage(message, command === 'copy-selected' ? '0' : undefined);
    chrome.contextMenus.create({ id: `${prefix}:${command}`, parentId, title, ...placement });
  }
}

async function updateMenus() {
  const refresh = ++menuRefresh;
  const [{ tabs }, [activeTab]] = await Promise.all([
    chrome.windows.getLastFocused({ windowTypes: ['normal'], populate: true }),
    chrome.tabs.query({ lastFocusedWindow: true, active: true }),
  ]);
  if (refresh !== menuRefresh) return;

  const count = tabs.filter(tab => tab.highlighted).length;
  const activeUrl = activeTab?.url ?? '';
  const title = chrome.i18n.getMessage(copyCommands['copy-selected'], String(count));
  chrome.contextMenus.update('page:copy-selected', { title });
  chrome.contextMenus.update('action:copy-selected', { title });
  chrome.contextMenus.update('page:copy', { visible: !webStore.test(activeUrl) });
}

function refreshMenus() {
  updateMenus().catch(error => console.warn('无法更新右键菜单', error));
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    createMenus('page', { contexts: pageContexts, documentUrlPatterns: pagePatterns });
    createMenus('action', { contexts: ['action'] });
    if (tabMenus) {
      chrome.contextMenus.create({ id: 'tab:copy-selected', title: chrome.i18n.getMessage('tabMenuSelected'), contexts: ['tab'] });
    }
    refreshMenus();
  });
});
chrome.tabs.onHighlighted.addListener(refreshMenus);
chrome.tabs.onActivated.addListener(refreshMenus);
chrome.windows.onFocusChanged.addListener(refreshMenus);
chrome.tabs.onUpdated.addListener((_tabId, change, tab) => {
  if (tab.active && change.url) refreshMenus();
});

function setCopyBadge(count) {
  clearTimeout(badgeTimer);
  chrome.action.setBadgeText({ text: count === null ? '!' : String(count) });
  if (count !== null) {
    badgeTimer = setTimeout(() => chrome.action.setBadgeText({ text: '' }), 1500);
  }
}

async function writeClipboard(text) {
  const contexts = await chrome.runtime.getContexts({
    contextTypes: ['OFFSCREEN_DOCUMENT'],
    documentUrls: [chrome.runtime.getURL(offscreenPage)],
  });
  if (!contexts.length) {
    await chrome.offscreen.createDocument({
      url: offscreenPage,
      reasons: ['CLIPBOARD'],
      justification: chrome.i18n.getMessage('clipboardJustification'),
    });
  }

  try {
    const copied = await chrome.runtime.sendMessage({ type: 'clipboard-write', text });
    if (!copied) throw new Error('剪贴板写入失败');
  } finally {
    await chrome.offscreen.closeDocument();
  }
}

function copyTabs(command) {
  copyQueue = copyQueue.then(async () => {
    let tabs;
    if (command === 'copy-all') {
      tabs = await chrome.tabs.query({});
    } else if (command === 'copy-window') {
      tabs = await chrome.tabs.query({ lastFocusedWindow: true });
    } else {
      const { tabs: windowTabs } = await chrome.windows.getLastFocused({
        windowTypes: ['normal'],
        populate: true,
      });
      tabs = windowTabs.filter(tab => tab.highlighted);
    }

    const text = tabsToText(tabs);
    await writeClipboard(text);
    setCopyBadge(text ? text.split('\n').length : 0);
  }).catch(error => {
    console.error('复制标签链接失败', error);
    setCopyBadge(null);
  });
}

chrome.contextMenus.onClicked.addListener(({ menuItemId }) => {
  const command = menuItemId.split(':')[1];
  if (Object.hasOwn(copyCommands, command)) copyTabs(command);
});
chrome.commands.onCommand.addListener(copyTabs);

async function openTabs({ urls, windowId, newWindow }) {
  if (newWindow) {
    try {
      const window = await chrome.windows.create({ url: urls, focused: true });
      const opened = window.tabs.length;
      return { opened, failed: urls.length - opened };
    } catch {
      // Chrome can reject the whole URL array before creating the window.
      windowId = undefined;
    }
  }

  let opened = 0;
  for (const url of urls) {
    try {
      if (windowId === undefined) {
        const window = await chrome.windows.create({ url: [url], focused: true });
        windowId = window.id;
      } else {
        await chrome.tabs.create({ windowId, url, active: false });
      }
      opened++;
    } catch {
      // Continue with the next URL after a navigation request is rejected.
    }
  }
  return { opened, failed: urls.length - opened };
}

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'open-tabs') {
    openTabs(message).then(sendResponse);
    return true;
  }
  if (message.type === 'copy-badge') {
    setCopyBadge(message.count);
    sendResponse();
  }
});
