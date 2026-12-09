import { countUrlLines, tabsToText } from './urls.js';

const copyCommands = {
  'copy-selected': 'menuSelected',
  'copy-window': 'scopeWindow',
  'copy-all': 'scopeAll',
};
const pageContexts = ['page', 'frame', 'selection', 'link', 'image'];
const pagePatterns = ['*://*/*', 'file:///*'];
const webStoreUrl = /^https?:\/\/(?:chromewebstore\.google\.com(?:[/?#]|$)|chrome\.google\.com\/webstore(?:[/?#]|$))/i;
const offscreenPage = 'offscreen.html';
const badgeDurationMs = 1500;

// Older versions of Chrome reject the tab context.
const supportsTabMenu = Object.values(chrome.contextMenus.ContextType).includes('tab');
let menuRefreshId = 0;
let copyQueue = Promise.resolve();
let badgeTimer;

function createCopyMenu(prefix, placement) {
  const parentId = `${prefix}:copy`;
  chrome.contextMenus.create({ id: parentId, title: chrome.i18n.getMessage('copyHeading'), ...placement });
  for (const [command, messageKey] of Object.entries(copyCommands)) {
    const title = chrome.i18n.getMessage(messageKey, command === 'copy-selected' ? '0' : undefined);
    chrome.contextMenus.create({ id: `${prefix}:${command}`, parentId, title, ...placement });
  }
}

async function updateCopyMenus() {
  const refreshId = ++menuRefreshId;
  const [{ tabs }, [activeTab]] = await Promise.all([
    chrome.windows.getLastFocused({ windowTypes: ['normal'], populate: true }),
    chrome.tabs.query({ lastFocusedWindow: true, active: true }),
  ]);
  // A newer focus or selection event may finish its queries first.
  if (refreshId !== menuRefreshId) return;

  const count = tabs.filter(tab => tab.highlighted).length;
  const activeUrl = activeTab?.url ?? '';
  const title = chrome.i18n.getMessage(copyCommands['copy-selected'], String(count));
  chrome.contextMenus.update('page:copy-selected', { title });
  chrome.contextMenus.update('action:copy-selected', { title });
  chrome.contextMenus.update('page:copy', { visible: !webStoreUrl.test(activeUrl) });
}

function refreshCopyMenus() {
  updateCopyMenus().catch(error => console.warn('Could not update the copy menus.', error));
}

function setCopyBadge(count) {
  clearTimeout(badgeTimer);
  chrome.action.setBadgeText({ text: count === null ? '!' : String(count) });
  if (count !== null) {
    badgeTimer = setTimeout(() => chrome.action.setBadgeText({ text: '' }), badgeDurationMs);
  }
}

async function writeClipboardInBackground(text) {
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
    if (!copied) throw new Error('Could not write to the clipboard.');
  } finally {
    await chrome.offscreen.closeDocument();
  }
}

async function getTabsForCopy(command) {
  if (command === 'copy-all') return chrome.tabs.query({});
  if (command === 'copy-window') return chrome.tabs.query({ lastFocusedWindow: true });

  const { tabs } = await chrome.windows.getLastFocused({ windowTypes: ['normal'], populate: true });
  return tabs.filter(tab => tab.highlighted);
}

function queueCopy(command) {
  // Chrome allows only one offscreen document, so clipboard writes must run in sequence.
  copyQueue = copyQueue.then(async () => {
    const text = tabsToText(await getTabsForCopy(command));
    await writeClipboardInBackground(text);
    setCopyBadge(countUrlLines(text));
  }).catch(error => {
    console.error('Could not copy tab links.', error);
    setCopyBadge(null);
  });
}

async function openTabs({ urls, windowId, newWindow }) {
  if (newWindow) {
    try {
      const window = await chrome.windows.create({ url: urls, focused: true });
      const opened = window.tabs.length;
      return { opened, failed: urls.length - opened };
    } catch {
      // One rejected URL can prevent Chrome from creating the entire window.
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
      // A rejected address must not stop the rest of the batch.
    }
  }
  return { opened, failed: urls.length - opened };
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    createCopyMenu('page', { contexts: pageContexts, documentUrlPatterns: pagePatterns });
    createCopyMenu('action', { contexts: ['action'] });
    if (supportsTabMenu) {
      chrome.contextMenus.create({
        id: 'tab:copy-selected',
        title: chrome.i18n.getMessage('tabMenuSelected'),
        contexts: ['tab'],
      });
    }
    refreshCopyMenus();
  });
});

chrome.tabs.onHighlighted.addListener(refreshCopyMenus);
chrome.tabs.onActivated.addListener(refreshCopyMenus);
chrome.windows.onFocusChanged.addListener(refreshCopyMenus);
chrome.tabs.onUpdated.addListener((_tabId, change, tab) => {
  if (tab.active && change.url) refreshCopyMenus();
});

chrome.contextMenus.onClicked.addListener(({ menuItemId }) => {
  const command = menuItemId.split(':')[1];
  if (Object.hasOwn(copyCommands, command)) queueCopy(command);
});
chrome.commands.onCommand.addListener(queueCopy);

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
