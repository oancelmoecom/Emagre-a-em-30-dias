import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFICIAL_CHECKOUT_URL,
  OFFICIAL_VSL_URL,
  buildCheckoutUrl,
  buildYouTubeEmbedUrl,
  parseYouTubeVideoId,
} from './links';
import { toggleFaqItem } from './faqLogic';

test('parseYouTubeVideoId extracts exact VSL ID from official youtu.be link', () => {
  assert.equal(parseYouTubeVideoId(OFFICIAL_VSL_URL), 'x990GLeFeHI');
});

test('parseYouTubeVideoId handles standard watch and embed URLs', () => {
  assert.equal(
    parseYouTubeVideoId('https://www.youtube.com/watch?v=x990GLeFeHI&feature=share'),
    'x990GLeFeHI',
  );
  assert.equal(
    parseYouTubeVideoId('https://www.youtube.com/embed/x990GLeFeHI'),
    'x990GLeFeHI',
  );
  assert.equal(parseYouTubeVideoId('not-a-url'), null);
});

test('buildYouTubeEmbedUrl returns responsive embed endpoint for official VSL', () => {
  const embed = buildYouTubeEmbedUrl(OFFICIAL_VSL_URL);
  assert.ok(embed.startsWith('https://www.youtube.com/embed/x990GLeFeHI?'));
});

test('buildCheckoutUrl returns exact base URL when no tracking params exist', () => {
  assert.equal(buildCheckoutUrl(OFFICIAL_CHECKOUT_URL, ''), OFFICIAL_CHECKOUT_URL);
});

test('buildCheckoutUrl preserves UTM, fbclid, and affiliate parameters without modifying base URL', () => {
  const result = buildCheckoutUrl(
    OFFICIAL_CHECKOUT_URL,
    '?utm_source=meta&utm_campaign=verao&fbclid=abc123&unrelated=ignore',
  );
  const parsed = new URL(result);
  const expectedBase = new URL(OFFICIAL_CHECKOUT_URL);
  assert.equal(`${parsed.origin}${parsed.pathname}`, `${expectedBase.origin}${expectedBase.pathname}`);
  assert.equal(parsed.searchParams.get('affiliate'), 'PpNoPy2C');
  assert.equal(parsed.searchParams.get('utm_source'), 'meta');
  assert.equal(parsed.searchParams.get('utm_campaign'), 'verao');
  assert.equal(parsed.searchParams.get('fbclid'), 'abc123');
  assert.equal(parsed.searchParams.get('unrelated'), null);
});

test('toggleFaqItem opens closed item and collapses already open item', () => {
  assert.equal(toggleFaqItem(null, 0), 0);
  assert.equal(toggleFaqItem(0, 0), null);
  assert.equal(toggleFaqItem(0, 3), 3);
  assert.equal(toggleFaqItem(2, -1), 2);
});
