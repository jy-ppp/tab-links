import { countUrlLines, parseUrls, tabsToText } from './urls.js';

const copyFeedbackDurationMs = 1500;
const openForm = document.querySelector('#open-form');
const urlInput = document.querySelector('#urls');
const newWindowCheckbox = document.querySelector('#new-window');
const openButton = document.querySelector('#open');
const recognizedCount = document.querySelector('#recognized');
const openStatus = document.querySelector('#open-status');
const copyStatus = document.querySelector('#copy-status');
const copyButtons = {
  selected: document.querySelector('#copy-selected'),
  current: document.querySelector('#copy-window'),
  all: document.querySelector('#copy-all'),
};

const popupWindow = chrome.windows.getCurrent();
let opening = false;
let parsedInput;
let copyRefreshId = 0;

function localizePopup() {
  document.documentElement.lang = chrome.i18n.getUILanguage();
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = chrome.i18n.getMessage(element.dataset.i18n);
  }
  urlInput.placeholder = chrome.i18n.getMessage(urlInput.dataset.i18nPlaceholder);
}

function updateOpenForm() {
  parsedInput = parseUrls(urlInput.value);
  recognizedCount.textContent = chrome.i18n.getMessage('linksFound', String(parsedInput.urls.length));
  openButton.disabled = opening || !urlInput.value.trim();
}

async function updateCopyButtons() {
  const refreshId = ++copyRefreshId;
  const [{ id: windowId }, all] = await Promise.all([popupWindow, chrome.tabs.query({})]);
  const current = all.filter(tab => tab.windowId === windowId);
  const tabsByScope = { selected: current.filter(tab => tab.highlighted), current, all };
  // Overlapping queries must not overwrite counts from a newer refresh.
  if (refreshId === copyRefreshId) {
    for (const [scope, button] of Object.entries(copyButtons)) {
      const count = String(tabsByScope[scope].length);
      button.querySelector('.count-value').textContent = count;
      button.setAttribute('aria-label', chrome.i18n.getMessage(button.dataset.i18nCountLabel, count));
      button.disabled = false;
    }
  }
  return tabsByScope;
}

function refreshCopyButtons() {
  updateCopyButtons().catch(() => {
    copyStatus.textContent = chrome.i18n.getMessage('tabListError');
  });
}

function registerCopyButton(scope, button) {
  const badge = button.querySelector('.count');
  let copiedTimer;

  button.addEventListener('click', async () => {
    clearTimeout(copiedTimer);
    badge.classList.remove('copied');
    copyStatus.textContent = '';
    let count = null;
    try {
      const tabsByScope = await updateCopyButtons();
      const text = tabsToText(tabsByScope[scope]);
      await navigator.clipboard.writeText(text);
      count = countUrlLines(text);
      copyStatus.textContent = chrome.i18n.getMessage('copiedLinks', String(count));
      badge.classList.add('copied');
      clearTimeout(copiedTimer);
      copiedTimer = setTimeout(() => badge.classList.remove('copied'), copyFeedbackDurationMs);
    } catch {
      copyStatus.textContent = chrome.i18n.getMessage('copyError');
    }
    chrome.runtime.sendMessage({ type: 'copy-badge', count }).catch(error => {
      console.error('Could not update the copy badge.', error);
    });
  });
}

async function openBatch(event) {
  event.preventDefault();
  if (openButton.disabled) return;

  const { urls, skipped } = parsedInput;
  opening = true;
  urlInput.readOnly = true;
  newWindowCheckbox.disabled = true;
  openButton.disabled = true;
  openStatus.textContent = chrome.i18n.getMessage('openingLinks');

  try {
    const { id: windowId } = await popupWindow;
    const { opened, failed } = urls.length
      ? await chrome.runtime.sendMessage({ type: 'open-tabs', urls, windowId, newWindow: newWindowCheckbox.checked })
      : { opened: 0, failed: 0 };
    openStatus.textContent = chrome.i18n.getMessage('openResult', [String(opened), String(skipped + failed)]);
    urlInput.value = '';
    refreshCopyButtons();
  } catch {
    openStatus.textContent = chrome.i18n.getMessage('openError');
  } finally {
    opening = false;
    urlInput.readOnly = false;
    newWindowCheckbox.disabled = false;
    updateOpenForm();
    urlInput.focus();
  }
}

localizePopup();
for (const [scope, button] of Object.entries(copyButtons)) {
  registerCopyButton(scope, button);
}

chrome.tabs.onHighlighted.addListener(refreshCopyButtons);
chrome.tabs.onCreated.addListener(refreshCopyButtons);
chrome.tabs.onRemoved.addListener(refreshCopyButtons);
chrome.tabs.onAttached.addListener(refreshCopyButtons);
chrome.tabs.onDetached.addListener(refreshCopyButtons);

urlInput.addEventListener('input', () => {
  openStatus.textContent = '';
  updateOpenForm();
});

openForm.addEventListener('keydown', event => {
  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
    event.preventDefault();
    openForm.requestSubmit();
  }
});
openForm.addEventListener('submit', openBatch);

updateOpenForm();
refreshCopyButtons();
urlInput.focus();
