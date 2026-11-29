import assert from 'node:assert/strict';
import { test } from 'node:test';
import { includeEntry, readingMinutes, tagSlug } from './publish.ts';

test('drafts stay in dev and drop out of production', () => {
  assert.equal(includeEntry(true, false), true);
  assert.equal(includeEntry(true, true), false);
  assert.equal(includeEntry(false, true), true);
  assert.equal(includeEntry(false, false), true);
  assert.equal(includeEntry(undefined, true), true);
});

test('tag slugs are lowercase and hyphenated', () => {
  assert.equal(tagSlug('Layout'), 'layout');
  assert.equal(tagSlug('IoT security'), 'iot-security');
  assert.equal(tagSlug('  '), '');
});

test('reading time uses about 220 words per minute', () => {
  assert.equal(readingMinutes('one two three'), 1);
  const words = Array.from({ length: 440 }, () => 'word').join(' ');
  assert.equal(readingMinutes(words), 2);
});
