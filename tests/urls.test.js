import assert from 'node:assert/strict';
import test from 'node:test';
import { parseUrls, tabsToText } from '../extension/urls.js';

test('接受五种完整 URL，去掉行首尾空白并忽略空行', () => {
  assert.deepEqual(parseUrls('\r\n http://example.com/a?b=1 \r\nhttps://example.com/\nfile:///tmp/a%20b.txt\rchrome://settings/\n \t'), {
    urls: ['http://example.com/a?b=1', 'https://example.com/', 'file:///tmp/a%20b.txt', 'chrome://settings/'],
    skipped: 0,
  });
  assert.deepEqual(parseUrls('chrome-extension://abcdefghijklmnopabcdefghijklmnop/popup.html'), {
    urls: ['chrome-extension://abcdefghijklmnopabcdefghijklmnop/popup.html'],
    skipped: 0,
  });
});

test('为域名、域名加路径和带端口的域名补 https', () => {
  assert.deepEqual(parseUrls('example.com\nexample.com/a?b=1#top\nsub.example.com:8443/path\n例子.中国'), {
    urls: ['https://example.com', 'https://example.com/a?b=1#top', 'https://sub.example.com:8443/path', 'https://例子.中国'],
    skipped: 0,
  });
});

test('为 localhost、IPv4 和 IPv6 补 http', () => {
  assert.deepEqual(parseUrls('localhost\nlocalhost:3000/api\n127.0.0.1\n192.168.1.2:8080\n::1\n[2001:db8::1]:8080/path'), {
    urls: ['http://localhost', 'http://localhost:3000/api', 'http://127.0.0.1', 'http://192.168.1.2:8080', 'http://[::1]', 'http://[2001:db8::1]:8080/path'],
    skipped: 0,
  });
});

test('从文字和 Markdown 提取同一行里的多个 HTTP 链接，去掉外围标点', () => {
  const input = '请看 (https://example.com/A_(B_(C)))，再看 http://other.test/path!\n[标题](https://docs.test/a?q=1)[第二条](https://docs.test/b)\n地址是 https://a.test/p,http://b.test/q。';
  assert.deepEqual(parseUrls(input), {
    urls: ['https://example.com/A_(B_(C))', 'http://other.test/path', 'https://docs.test/a?q=1', 'https://docs.test/b', 'https://a.test/p', 'http://b.test/q'],
    skipped: 0,
  });
});

test('按行统计纯文字、无效地址和不支持的协议，空行不计入', () => {
  const input = '纯文字\n \njavascript:alert("https://example.com")\ndata:text/plain,https://example.com\nftp://example.com/?next=https://example.com\nmailto:user@example.com\n999.1.1.1\nhttps://\n文字里的 file:///tmp/test';
  assert.deepEqual(parseUrls(input), { urls: [], skipped: 8 });
});

test('不去重：重复的链接按输入顺序逐个保留', () => {
  assert.deepEqual(parseUrls('example.com\n[重复](https://example.com)\nhttp://one.test\nhttps://example.com\nhttp://two.test\nhttp://one.test'), {
    urls: ['https://example.com', 'https://example.com', 'http://one.test', 'https://example.com', 'http://two.test', 'http://one.test'],
    skipped: 0,
  });
  assert.deepEqual(parseUrls(' \n\t'), { urls: [], skipped: 0 });
});

test('复制先按窗口再按标签位置排序，保留重复 URL 和输入顺序', () => {
  const tabs = Object.freeze([
    { windowId: 7, index: 0, url: 'https://example.com/same' },
    { windowId: 2, index: 2, url: 'https://example.com/same' },
    { windowId: 2, index: 1, url: 'https://example.com/first' },
  ]);
  assert.equal(tabsToText(tabs), 'https://example.com/first\nhttps://example.com/same\nhttps://example.com/same');
});

test('复制优先采用 url，再采用 pendingUrl，跳过两者都为空的标签', () => {
  assert.equal(tabsToText([
    { windowId: 1, index: 0, url: 'chrome://settings/', pendingUrl: 'https://pending.test' },
    { windowId: 1, index: 1, url: '', pendingUrl: 'https://loading.test' },
    { windowId: 1, index: 2, pendingUrl: 'https://also-loading.test' },
    { windowId: 1, index: 3, url: '', pendingUrl: '' },
    { windowId: 1, index: 4 },
  ]), 'chrome://settings/\nhttps://loading.test\nhttps://also-loading.test');
  assert.equal(tabsToText([]), '');
});
