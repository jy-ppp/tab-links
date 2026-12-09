import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const css = readFileSync(new URL('../extension/popup.css', import.meta.url), 'utf8');

function variables(block) {
  assert.ok(block, '找不到配色变量');
  return Object.fromEntries(
    [...block.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map(([, key, value]) => [key, value.trim()]),
  );
}

function color(value) {
  if (/^#(?:[a-f\d]{3}|[a-f\d]{6})$/i.test(value)) {
    const hex = value.slice(1);
    const channels = hex.length === 3 ? [...hex].map(char => char.repeat(2)) : hex.match(/../g);
    return [...channels.map(channel => Number.parseInt(channel, 16)), 1];
  }
  const rgba = /^rgba\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*,\s*([\d.]+)\s*\)$/.exec(value);
  assert.ok(rgba, `不支持的颜色值 ${value}`);
  return rgba.slice(1).map(Number);
}

function composite([r, g, b, alpha], background) {
  return [r, g, b].map((channel, index) => channel * alpha + background[index] * (1 - alpha));
}

function luminance([r, g, b]) {
  const [red, green, blue] = [r, g, b].map(channel => {
    const srgb = channel / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(foreground, background) {
  const a = luminance(foreground);
  const b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

const light = variables(/^:root\s*\{([^}]+)\}/.exec(css)?.[1]);
const dark = variables(/@media\s*\(prefers-color-scheme: dark\)\s*\{\s*:root\s*\{([^}]+)\}/.exec(css)?.[1]);

for (const [theme, palette] of [['浅色', light], ['深色', { ...light, ...dark }]]) {
  test(`${theme}弹窗文字及控件符合 WCAG 2.2 AA 对比度`, () => {
    function getColor(name) {
      const value = palette[`--${name}`];
      assert.ok(value, `缺少颜色变量 --${name}`);
      const alias = /^var\(--([\w-]+)\)$/.exec(value);
      return alias ? getColor(alias[1]) : color(value);
    }

    function check(foreground, background, minimum, overlay) {
      let surface = getColor(background);
      if (overlay) surface = composite(getColor(overlay), surface);
      const ratio = contrast(getColor(foreground), surface);
      const pair = overlay ? `${foreground} / ${overlay} + ${background}` : `${foreground} / ${background}`;
      assert.ok(ratio >= minimum, `${pair} 为 ${ratio.toFixed(3)}:1，低于 ${minimum}:1`);
    }

    for (const surface of ['ground', 'tile', 'hover']) {
      check('ink', surface, 4.5);
      check('soft', surface, 4.5);
      check('badge-text', surface, 4.5, 'tint');
      check('focus', surface, 3);
    }
    check('link', 'ground', 4.5);
    check('link', 'tile', 4.5);
    check('on-action', 'action', 4.5);
    check('on-action', 'action-hover', 4.5);
    check('action', 'ground', 3);
    check('action-hover', 'ground', 3);
  });
}
