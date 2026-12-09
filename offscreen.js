const clipboardField = document.querySelector('textarea');

// Offscreen documents only have access to chrome.runtime among extension APIs.
chrome.runtime.onMessage.addListener(({ type, text }, _sender, sendResponse) => {
  if (type !== 'clipboard-write') return;

  clipboardField.value = text;
  clipboardField.select();
  sendResponse(document.execCommand('copy'));
});
