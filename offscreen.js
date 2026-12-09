const clipboard = document.querySelector('textarea');
// Offscreen documents only get chrome.runtime, so no chrome.i18n here.

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type !== 'clipboard-write') return;

  clipboard.value = message.text;
  clipboard.select();
  sendResponse(document.execCommand('copy'));
});
