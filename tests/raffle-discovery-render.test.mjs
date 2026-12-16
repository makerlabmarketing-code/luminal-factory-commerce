import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
const require = createRequire(import.meta.url);
const dictionary = JSON.parse(readFileSync('src/lib/i18n/copy.json', 'utf8'));
let locale = 'en';
function loadRaffleModule(filename, mocks = {}) {
  const mod = { exports: {} };
  const code = ts.transpileModule(readFileSync(`src/features/raffle/${filename}`, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText;
  new Function('require', 'module', 'exports', code)(name => {
    if (Object.hasOwn(mocks, name)) return mocks[name];
    if (name === '@/lib/i18n/server') return { getLocale: async () => locale, getTranslator: async () => text => dictionary[text]?.[locale === 'vi' ? 1 : 0] ?? text };
    if (name === '@/lib/i18n/locale') return { localeHref: href => `/${locale}${href}` };
    if (name === '@/lib/i18n/link') return { default: ({ href, children, ...props }) => React.createElement('a', { ...props, href: `/${locale}${href}` }, children), __esModule: true };
    if (name === '@/features/shop/shop-media') return { ShopMedia: ({ media }) => React.createElement('img', { src: media.src, alt: media.alt }) };
    if (name === '@/components/discovery/meowhe-story') return { meowheDiscoveryStory: () => 'Meowhe story' };
    if (name === '@/features/archive/archive-content') return { getCuratedArchiveEntries: () => [] };
    if (name === 'next/image') return { default: ({ src, alt }) => React.createElement('img', { src, alt }), __esModule: true };
    if (name === './raffle-detail-service') return { isRaffleEntryPresentationEnabled: () => false };
    if (name === './raffle-window') return loadRaffleModule('raffle-window.ts');
    if (name === './raffle-shipping') return loadRaffleModule('raffle-shipping.ts');
    if (name === './raffle-entry-form') return {
      RaffleEntryForm: ({ enabled }) => enabled ? React.createElement('button', null, 'Entry form launcher') : null,
    };
    if (name.endsWith('.css')) return {};
    if (name === './raffle-cover') return { RaffleCover: ({ src, alt }) => React.createElement('img', { src, alt }) };
    // A missing internal mock must fail with the actual dependency name instead
    // of a vague module-not-found error in the aggregate CI test output.
    if (name.startsWith('@/') || name.startsWith('./')) {
      throw new Error(`Raffle render test has no mock for dependency: ${name}`);
    }
    return require(name);
  }, mod, mod.exports);
  return mod.exports;
}

const { RaffleDiscovery } = loadRaffleModule('raffle-discovery.tsx');
const { RaffleDetailView } = loadRaffleModule('raffle-detail.tsx');
const render = async (releases, featuredMeowhe) => renderToStaticMarkup(await RaffleDiscovery({ releases, featuredMeowhe, locale }));

test('verified release status precedes the approved Meowhe photo and story', async () => {
  locale = 'en';
  const html = await render({ state: 'empty', entries: [] }, {
    title: 'Meowhe Lolipop', href: '/shop/meowhe-lolipop',
    media: { type: 'image', productionApproved: true, src: '/meowhe.webp', alt: 'Meowhe photo' },
  });
  assert.match(html, /data-raffle-release-status="empty".*No announced releases.*<h2>Meowhe Lolipop<\/h2>.*<img[^>]+alt="Meowhe photo".*Meowhe story/);
  assert.doesNotMatch(html, /role="timer"|raffle-demo/);
  assert.doesNotMatch(html, /href="[^"]*\/shop\b/);
});

test('both locales distinguish unavailable/disabled from verified empty and localize retry/navigation', async () => {
  for (locale of ['en', 'vi']) {
    const titles = {
      disabled: 'Raffle listings are paused',
      unavailable: 'Release information is unavailable',
      empty: 'No announced releases',
    };
    for (const state of Object.keys(titles)) {
      const html = await render({ state, entries: [] });
      assert.equal((html.match(/<h1\b/g) ?? []).length, 1);
      for (const [variant, title] of Object.entries(titles)) {
        assert.equal(html.includes(dictionary[title][locale === 'vi' ? 1 : 0]), state === variant);
      }
      if (state === 'disabled') {
        assert.match(html, /class="button-link" href="[^"]*\/archive"/);
      }
      assert.equal(html.includes(`href="/${locale}/raffle"`), state === 'unavailable');
      assert.ok(html.includes(`href="/${locale}/archive"`));
      assert.ok(!html.includes(`href="/${locale}/shop"`));
      assert.doesNotMatch(html, /Show more|Xem thêm/);
      assert.match(html, /Meowhe story/);
      assert.doesNotMatch(html, /role="timer"|raffle-demo/);
      assert.doesNotMatch(html, /<form|type="submit"/);
    }
  }
});

test('published cards preserve source identity, escape content, show UTC+7 semantic dates and detail-only links', async () => {
  const entries = ['open', 'upcoming', 'closed', 'completed', 'cancelled'].map(state => ({ id: state, slug: `release-${state}`, title: '<Meowhe>', summary: '<script>source</script>', state,
    opensAt: state === 'cancelled' ? null : '2026-10-07T00:00:00Z', closesAt: state === 'cancelled' ? null : '2026-10-07T01:00:00Z' }));
  for (locale of ['en', 'vi']) {
    const html = await render({ state: 'ready', entries });
    assert.equal((html.match(/<h2\b/g) ?? []).length, 7);
    assert.ok(html.includes(`data-raffle-release-status="ready"`));
    assert.ok(html.indexOf(`href="/${locale}/raffle/release-open"`) < html.indexOf('href="#announced-releases"'));
    assert.match(html, /href="#announced-releases".*id="announced-releases"/);
    assert.doesNotMatch(html, /#raffle-entry/);
    assert.equal((html.match(/<time /g) ?? []).length, 8);
    assert.ok(html.includes('dateTime="2026-10-07T00:00:00Z"'));
    assert.ok(html.includes('Asia/Ho_Chi_Minh (UTC+7)'));
    assert.ok(html.includes('&lt;Meowhe&gt;')); assert.ok(html.includes('&lt;script&gt;'));
    for (const entry of entries) assert.ok(html.includes(`href="/${locale}/raffle/${entry.slug}"`));
    assert.doesNotMatch(html, /<form|<script|Enter raffle|No announced releases/);
  }
});

test('cards show approved cover art only when supplied, retaining title and navigation when absent', async () => {
  locale = 'vi';
  const release = { id: 'release', slug: 'release', title: 'Meowhe', summary: null, state: 'open', opensAt: null, closesAt: null };
  const absent = await render({ state: 'ready', entries: [release] });
  assert.doesNotMatch(absent, /<img/);
  const present = await render({ state: 'ready', entries: [{ ...release, media: { src: '/images/approved.webp', alt: 'Lolipop' } }] });
  assert.match(present, /src="\/images\/approved.webp" alt="Lolipop"/);
  assert.match(present, /href="\/vi\/raffle\/release"/);
  assert.equal((present.match(/<h1\b/g) ?? []).length, 1);
});

test('direct raffle links use server time and hide entry outside a confirmed open window', async () => {
  const opensAt = '2026-10-07T07:00:00+07:00';
  const closesAt = '2026-10-07T08:00:00+07:00';
  const start = Date.parse(opensAt);
  const end = Date.parse(closesAt);
  const renderDetail = async (now, change = {}, entryEnabled = true) =>
    renderToStaticMarkup(await RaffleDetailView({
      raffle: {
        id: 'release', title: 'Meowhe', status: 'OPEN', rulesVersion: 'v1',
        presentationTimeZone: 'Asia/Ho_Chi_Minh', opensAt, closesAt, evaluatedAt: now, ...change,
      },
      entryEnabled, turnstileSiteKey: 'test-site-key',
    }));

  for (locale of ['en', 'vi']) {
    const assertStatus = (html, key) => {
      assert.ok(html.includes(`<dd>${dictionary[key][locale === 'vi' ? 1 : 0]}</dd>`));
    };
    const atOpening = await renderDetail(start);
    assertStatus(atOpening, 'Đang mở');
    assert.match(atOpening, /Entry form launcher/);
    assert.ok(atOpening.includes(`dateTime="${opensAt}"`));
    assert.match(await renderDetail(end - 1), /Entry form launcher/);
    assert.doesNotMatch(await renderDetail(start, {}, false), /Entry form launcher/);
    const atClosing = await renderDetail(end);
    assertStatus(atClosing, 'Đã đóng');
    assert.doesNotMatch(atClosing, /Entry form launcher/);
    assertStatus(await renderDetail(start - 1, { status: 'SCHEDULED' }), 'Sắp mở');
    assertStatus(await renderDetail(end, { status: 'DRAWN' }), 'Đã có kết quả');
    assertStatus(await renderDetail(start, { status: 'CANCELLED', opensAt: null, closesAt: null }), 'Đã huỷ');
    for (const html of [
      await renderDetail(start - 1),
      await renderDetail(start, { status: 'SCHEDULED' }),
      await renderDetail(start, { status: 'CLOSED' }),
      await renderDetail(start, { closesAt: opensAt }),
      await renderDetail(start, { opensAt: null }),
    ]) {
      assertStatus(html, 'Release information is unavailable');
      assert.doesNotMatch(html, /Entry form launcher/);
    }
  }
});

test('shipping estimates cost a second lookup only while entry is available', async () => {
  const environment = {
    COMMERCE_RAFFLE_DETAIL_ENABLED: 'true',
    COMMERCE_RAFFLE_ENTRY_ENABLED: 'true',
    NEXT_PUBLIC_CLOUDFLARE_TURNSTILE_SITE_KEY: 'test-site-key',
    NEXT_PUBLIC_SUPABASE_URL: 'https://example.test',
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'test-publishable-key',
  };
  const previous = Object.fromEntries(Object.keys(environment).map(name => [name, process.env[name]]));
  const now = Date.now();
  const active = {
    id: '550e8400-e29b-41d4-a716-446655440000', slug: 'meowhe', title: 'Meowhe', status: 'OPEN',
    summary: null, rules_summary: null, rules_version: 'v1', product_id: null,
    published_at: new Date(now - 7200000).toISOString(),
    opens_at: new Date(now - 3600000).toISOString(),
    closes_at: new Date(now + 3600000).toISOString(),
  };
  try {
    Object.assign(process.env, environment);
    for (const fixture of [
      { label: 'open', row: active, enabled: true, needsRates: true },
      { label: 'entry disabled', row: active, enabled: false, needsRates: false },
      { label: 'not opened yet', row: { ...active, opens_at: new Date(now + 60000).toISOString() }, enabled: true, needsRates: false },
      { label: 'expired OPEN', row: { ...active, closes_at: new Date(now - 60000).toISOString() }, enabled: true, needsRates: false },
      { label: 'closed', row: { ...active, status: 'CLOSED' }, enabled: true, needsRates: false },
    ]) {
      process.env.COMMERCE_RAFFLE_ENTRY_ENABLED = String(fixture.enabled);
      const tables = [];
      const { getPublishedRaffleBySlug } = loadRaffleModule('raffle-detail-service.ts', {
        'server-only': {},
        react: { cache: fn => fn },
        '@supabase/supabase-js': {
          createClient: () => ({
            from(table) {
              tables.push(table);
              if (table === 'raffle_shipping_rates') {
                return { select: () => ({ eq: async () => ({ data: [{ country_code: 'US', customer_minor: 800 }] }) }) };
              }
              const query = {
                select: () => query, eq: () => query, neq: () => query, lte: () => query,
                maybeSingle: async () => ({ data: fixture.row }),
              };
              return query;
            },
          }),
        },
      });
      const detail = await getPublishedRaffleBySlug('meowhe');
      assert.deepEqual(tables, fixture.needsRates ? ['raffles', 'raffle_shipping_rates'] : ['raffles'], fixture.label);
      assert.deepEqual(detail.shippingRates, fixture.needsRates ? { US: 800 } : undefined, fixture.label);
    }
  } finally {
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});
