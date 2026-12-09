import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

function readJson(path) {
  return JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
}

test('所有语言的消息键、占位符和 manifest 引用一致', () => {
  const manifest = readJson('../extension/manifest.json');
  const locales = readdirSync(new URL('../extension/_locales/', import.meta.url), { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)
    .sort();
  assert.deepEqual(locales, [
    'de', 'en', 'es', 'fr', 'id', 'it', 'ja', 'ko', 'nl', 'pl', 'pt_BR', 'ru', 'tr', 'vi', 'zh_CN', 'zh_TW',
  ]);
  assert.equal(manifest.default_locale, 'en');

  const english = readJson('../extension/_locales/en/messages.json');
  const keys = Object.keys(english).sort();
  const popup = readFileSync(new URL('../extension/popup.html', import.meta.url), 'utf8');
  const popupKeys = [...popup.matchAll(/data-i18n(?:-placeholder|-count-label)?="(\w+)"/g)];
  const manifestKeys = [...JSON.stringify(manifest).matchAll(/__MSG_([a-z0-9_]+?)__/gi)];

  for (const locale of locales) {
    const messages = readJson(`../extension/_locales/${locale}/messages.json`);
    assert.deepEqual(Object.keys(messages).sort(), keys, locale);

    for (const key of keys) {
      const label = `${locale}:${key}`;
      const { message, placeholders = {} } = messages[key];
      assert.ok(typeof message === 'string' && message.trim(), `${label} 缺少消息正文`);

      const expected = english[key].placeholders ?? {};
      const names = Object.keys(expected).sort();
      const used = [...new Set([...message.matchAll(/\$([a-z0-9_]+)\$/gi)].map(match => match[1]))].sort();
      assert.deepEqual(Object.keys(placeholders).sort(), names, `${label} 占位符定义不一致`);
      assert.deepEqual(used, names, `${label} 正文使用的占位符不一致`);
      for (const name of names) {
        const { content } = placeholders[name];
        assert.match(content, /^\$[1-9]$/, `${label} 的 ${name} 缺少参数位置`);
        assert.equal(content, expected[name].content, `${label} 的 ${name} 参数位置不一致`);
      }
    }

    for (const [, key] of manifestKeys) {
      assert.ok(Object.hasOwn(messages, key), `${locale} 缺少 manifest 消息 ${key}`);
    }
    for (const [, key] of popupKeys) {
      assert.ok(Object.hasOwn(messages, key), `${locale} 缺少弹窗消息 ${key}`);
    }

    for (const [label, scope] of [
      ['copySelectedLabel', 'scopeSelected'],
      ['copyWindowLabel', 'scopeWindow'],
      ['copyAllLabel', 'scopeAll'],
    ]) {
      assert.ok(messages[label].message.includes(messages[scope].message), `${locale}:${label} 缺少可见范围名称`);
      assert.match(messages[label].message, /\$COUNT\$/, `${locale}:${label} 缺少数量占位符`);
    }
  }
});

test('各语言的扩展名称、短名和简短描述符合长度限制', () => {
  for (const locale of readdirSync(new URL('../extension/_locales/', import.meta.url))) {
    const messages = readJson(`../extension/_locales/${locale}/messages.json`);
    for (const [key, limit] of [['extensionName', 75], ['extensionShortName', 12], ['extensionDescription', 132]]) {
      const length = [...messages[key].message].length;
      assert.ok(length <= limit, `${locale}:${key} 为 ${length} 字符，超过 ${limit}`);
    }
  }
});

test('16 份商店材料的标题和短描述与扩展文案一致', () => {
  const locales = readdirSync(new URL('../extension/_locales/', import.meta.url)).sort();
  const listings = readdirSync(new URL('../store/listing/', import.meta.url)).sort();
  assert.deepEqual(listings, locales.map(locale => `${locale}.md`));
  for (const locale of locales) {
    const { extensionName, extensionDescription } = readJson(`../extension/_locales/${locale}/messages.json`);
    const listing = readFileSync(new URL(`../store/listing/${locale}.md`, import.meta.url), 'utf8');
    const [, title, description] = listing.split(/^## .+$/m).map(section => section.trim());
    assert.equal(title, extensionName.message, locale);
    assert.equal(description, extensionDescription.message, locale);
  }
});

test('manifest 使用短名，保持四项权限和四个无默认键命令', () => {
  const manifest = readJson('../extension/manifest.json');
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.short_name, '__MSG_extensionShortName__');
  assert.equal(manifest.action.default_title, manifest.short_name);
  assert.deepEqual(manifest.permissions.sort(), ['clipboardWrite', 'contextMenus', 'offscreen', 'tabs']);
  assert.ok(!Object.hasOwn(manifest, 'host_permissions'));
  assert.ok(!Object.hasOwn(manifest, 'optional_host_permissions'));
  assert.ok(!Object.hasOwn(manifest, 'optional_permissions'));
  assert.equal(manifest.homepage_url, 'https://github.com/jy-ppp/tab-links-copy-open-urls');
  assert.deepEqual(Object.keys(manifest.commands).sort(), ['_execute_action', 'copy-all', 'copy-selected', 'copy-window']);
  for (const command of Object.values(manifest.commands)) {
    assert.ok(!Object.hasOwn(command, 'suggested_key'));
  }
});
