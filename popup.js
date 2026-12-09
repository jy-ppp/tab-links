import { parseUrls, tabsToText } from './urls.js';

const openForm = document.querySelector('#open-form');
const input = document.querySelector('#urls');
const newWindow = document.querySelector('#new-window');
const openButton = document.querySelector('#open');
const recognized = document.querySelector('#recognized');
const openStatus = document.querySelector('#open-status');
const copyStatus = document.querySelector('#copy-status');
const copyButtons = [
  document.querySelector('#copy-selected'),
  document.querySelector('#copy-window'),
  document.querySelector('#copy-all'),
];

document.documentElement.lang = chrome.i18n.getUILanguage();
for (const element of document.querySelectorAll('[data-i18n]')) {
  element.textContent = chrome.i18n.getMessage(element.dataset.i18n);
}
input.placeholder = chrome.i18n.getMessage(input.dataset.i18nPlaceholder);

const popupWindow = chrome.windows.getCurrent();
let opening = false;
let parsed = parseUrls('');
let copyRefresh = 0;

function updateInput() {
  parsed = parseUrls(input.value);
  recognized.textContent = chrome.i18n.getMessage('linksFound', String(parsed.urls.length));
  openButton.disabled = opening || !input.value.trim();
}

async function updateCopyButtons() {
  const refresh = ++copyRefresh;
  const [{ id: windowId }, all] = await Promise.all([popupWindow, chrome.tabs.query({})]);
  const current = all.filter(tab => tab.windowId === windowId);
  const selected = current.filter(tab => tab.highlighted);
  const scopes = [selected, current, all];
  if (refresh === copyRefresh) {
    copyButtons.forEach((button, index) => {
      const count = String(scopes[index].length);
      button.querySelector('.count-value').textContent = count;
      button.setAttribute('aria-label', chrome.i18n.getMessage(button.dataset.i18nCountLabel, count));
      button.disabled = false;
    });
  }
  return scopes;
}

function refreshCopyButtons() {
  updateCopyButtons().catch(() => {
    copyStatus.textContent = chrome.i18n.getMessage('tabListError');
  });
}

copyButtons.forEach((button, index) => {
  const badge = button.querySelector('.count');
  let copiedTimer;

  button.addEventListener('click', async () => {
    clearTimeout(copiedTimer);
    badge.classList.remove('copied');
    copyStatus.textContent = '';
    let count = null;
    try {
      const scopes = await updateCopyButtons();
      const text = tabsToText(scopes[index]);
      await navigator.clipboard.writeText(text);
      count = text ? text.split('\n').length : 0;
      copyStatus.textContent = chrome.i18n.getMessage('copiedLinks', String(count));
      badge.classList.add('copied');
      clearTimeout(copiedTimer);
      copiedTimer = setTimeout(() => badge.classList.remove('copied'), 1500);
    } catch {
      copyStatus.textContent = chrome.i18n.getMessage('copyError');
    }
    chrome.runtime.sendMessage({ type: 'copy-badge', count }).catch(console.error);
  });
});

chrome.tabs.onHighlighted.addListener(refreshCopyButtons);
chrome.tabs.onCreated.addListener(refreshCopyButtons);
chrome.tabs.onRemoved.addListener(refreshCopyButtons);
chrome.tabs.onAttached.addListener(refreshCopyButtons);
chrome.tabs.onDetached.addListener(refreshCopyButtons);

input.addEventListener('input', () => {
  openStatus.textContent = '';
  updateInput();
});

openForm.addEventListener('keydown', event => {
  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    openForm.requestSubmit();
  }
});

openForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (openButton.disabled) return;

  const { urls, skipped } = parsed;
  opening = true;
  input.readOnly = true;
  newWindow.disabled = true;
  openButton.disabled = true;
  openStatus.textContent = chrome.i18n.getMessage('openingLinks');

  try {
    const { id: windowId } = await popupWindow;
    const { opened, failed } = urls.length
      ? await chrome.runtime.sendMessage({ type: 'open-tabs', urls, windowId, newWindow: newWindow.checked })
      : { opened: 0, failed: 0 };
    openStatus.textContent = chrome.i18n.getMessage('openResult', [String(opened), String(skipped + failed)]);
    input.value = '';
    refreshCopyButtons();
  } catch {
    openStatus.textContent = chrome.i18n.getMessage('openError');
  } finally {
    opening = false;
    input.readOnly = false;
    newWindow.disabled = false;
    updateInput();
    input.focus();
  }
});

updateInput();
refreshCopyButtons();
input.focus();
