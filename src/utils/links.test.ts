import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFICIAL_CHECKOUT_URL,
  OFFICIAL_VSL_URL,
  buildCheckoutUrl,
  buildYouTubeEmbedUrl,
  buildYouTubeThumbnailUrl,
  parseYouTubeVideoId,
} from './links';
import { toggleFaqItem } from './faqLogic';

test('parseYouTubeVideoId extracts exact VSL ID from official youtu.be link', () => {
  assert.equal(parseYouTubeVideoId(OFFICIAL_VSL_URL), 'qT8vpv8ECZY');
});

test('parseYouTubeVideoId handles standard watch and embed URLs', () => {
  assert.equal(
    parseYouTubeVideoId('https://www.youtube.com/watch?v=qT8vpv8ECZY&feature=share'),
    'qT8vpv8ECZY',
  );
  assert.equal(
    parseYouTubeVideoId('https://www.youtube.com/embed/qT8vpv8ECZY'),
    'qT8vpv8ECZY',
  );
  assert.equal(parseYouTubeVideoId('not-a-url'), null);
});

test('buildYouTubeEmbedUrl returns privacy-enhanced embed endpoint for official VSL', () => {
  const embed = buildYouTubeEmbedUrl(OFFICIAL_VSL_URL);
  assert.ok(embed.startsWith('https://www.youtube-nocookie.com/embed/qT8vpv8ECZY?'));
});

test('buildYouTubeThumbnailUrl returns YouTube video cover URL for official VSL', () => {
  assert.equal(
    buildYouTubeThumbnailUrl(OFFICIAL_VSL_URL),
    'https://i.ytimg.com/vi/qT8vpv8ECZY/sddefault.jpg',
  );
  assert.equal(
    buildYouTubeThumbnailUrl(OFFICIAL_VSL_URL, 'hqdefault'),
    'https://i.ytimg.com/vi/qT8vpv8ECZY/hqdefault.jpg',
  );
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
