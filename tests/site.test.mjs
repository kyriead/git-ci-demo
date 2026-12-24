import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const output = new URL('../dist/', import.meta.url);

test('发布目录包含有标题和主标题的中文首页', async () => {
  const html = await readFile(new URL('index.html', output), 'utf8');
  assert.match(html, /<html lang="zh-CN">/);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /<h1>[^<]+<\/h1>/);
});

test('样式表可从项目子路径加载', async () => {
  const html = await readFile(new URL('index.html', output), 'utf8');
  const href = html.match(/<link rel="stylesheet" href="([^"]+)"/)?.[1];
  assert.ok(href, '首页需要引用样式表');
  const base = 'https://example.invalid/git-ci-demo/';
  const asset = new URL(href, base);
  assert.ok(asset.href.startsWith(base), '样式表必须在项目目录内');
  const css = await readFile(new URL(asset.href.slice(base.length), output), 'utf8');
  assert.ok(css.trim(), '样式表不能为空');
});
