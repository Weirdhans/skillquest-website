import assert from 'node:assert/strict';
import {readdir, readFile} from 'node:fs/promises';
import {test} from 'node:test';
import ts from 'typescript';

// The website must say what the app does (checked against the app on
// 1 January 2027): the app counts active days and has no streaks or streak
// freezes. These tests scan the marketing sources that describe the product.
// Out of scope on purpose: src/content/terms, the privacy texts in
// messages/*.json, and blog and tips articles (they may discuss streaks as a
// general idea, and the ones that mention SkillQuest say it has none).

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

const routingSource = await read('src/i18n/routing.ts');
const locales = [...routingSource.match(/locales: \[([^\]]+)\]/)[1].matchAll(/'([a-z]{2})'/g)].map((m) => m[1]);
const defaultLocale = routingSource.match(/defaultLocale: '([a-z]{2})'/)[1];
const routingStub = `export const routing = ${JSON.stringify({locales, defaultLocale})};`;

async function loadModule(path) {
  const {outputText} = ts.transpileModule(await read(path), {
    compilerOptions: {module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022}
  });
  const code = outputText.replace(
    "from '@/i18n/routing'",
    `from 'data:text/javascript,${encodeURIComponent(routingStub)}'`
  );
  return import(`data:text/javascript,${encodeURIComponent(code)}`);
}

const features = await loadModule('src/lib/feature-pages.ts');
const marketing = await loadModule('src/lib/marketing.ts');

// The word for a streak per language. French "une série de" and Italian
// "una serie di" mean "a range of" and are not about streaks.
const streakWords = [
  /streak/i,
  /\bracha/i,
  /\bséries?\b(?! de )/i,
  /\bserien?\b(?! di )/i
];

// A "custom series" (Premium, since app 1.0.13) is a saved set of rounds and
// breaks: eigene Serie, série personnalisée, serie personalizada. Those words
// are fine; any other "Serie" is still a streak.
const ownSeries =
  /(?:eigenen?|propres|propias?|tue|proprie) s[ée]ries?n?\b|\bs[ée]ries? person\w+/gi;

function assertNoStreak(text, label) {
  const rest = text.replace(ownSeries, '');
  for (const pattern of streakWords) {
    assert.doesNotMatch(rest, pattern, `${label} mentions a streak (${pattern})`);
  }
}

test('no guide, in any locale, says the app has streaks', () => {
  for (const locale of locales) {
    for (const page of features.getFeatureLandingPages(locale)) {
      assertNoStreak(JSON.stringify(page), `${locale}/features/${page.slug}`);
    }
  }
});

test('the marketing copy of every locale has no streaks', () => {
  for (const locale of locales) {
    assertNoStreak(JSON.stringify(marketing.getMarketingCopy(locale)), `marketing ${locale}`);
  }
});

test('the support page, welcome mail and parents page have no streaks', async () => {
  for (const path of [
    'src/app/[locale]/support/page.tsx',
    'src/lib/email-templates.mjs',
    'src/lib/parents-page.ts'
  ]) {
    assertNoStreak(await read(path), path);
  }
});

test('the streaks guide became the active-days guide in every locale', () => {
  assert.ok(features.translatedFeatureLandingSlugs.includes('active-days'));
  assert.ok(!features.translatedFeatureLandingSlugs.includes('streaks'));
  const terms = {
    nl: /actieve dag/i,
    en: /active day/i,
    de: /aktive[nr]? Tag/i,
    fr: /jours? actifs?/i,
    es: /días? activos?/i,
    it: /giorn[oi] attiv[oi]/i
  };
  for (const locale of locales) {
    assert.equal(features.getFeatureLandingPage(locale, 'streaks'), null, `${locale} streaks is gone`);
    const page = features.getFeatureLandingPage(locale, 'active-days');
    assert.equal(page?.slug, 'active-days', locale);
    assert.equal(page.sections.length, 3, locale);
    assert.equal(page.faq.length, 3, locale);
    assert.match(page.title, terms[locale], `${locale} title uses the app's own term`);
    assert.match(JSON.stringify(page), /10/, `${locale} names the 10-minute threshold`);
  }
});

test('every screenshot comes from the current set and exists in every language', async () => {
  // The set of 1 January 2027 (the store listings of app 1.0.14): a practice
  // schedule and the home screen widget are new, the family dashboard is gone,
  // and no theme text speaks of "consecutive days".
  const retired = ['05-rankings.png', '06-social-family.png', '06-family-dashboard.png'];
  // Only the current set is on disk: the old per-language folders are gone.
  assert.deepEqual(await readdir(new URL('public/screenshots/', root)), [marketing.SCREENSHOT_SET]);
  const used = new Set(marketing.screenshotNames);
  for (const locale of locales) {
    for (const page of features.getFeatureLandingPages(locale)) {
      used.add(page.screenshot);
    }
    assert.equal(
      marketing.getMarketingCopy(locale).product.captions.length,
      marketing.screenshotNames.length,
      `${locale}: one caption per screenshot`
    );
  }
  for (const name of retired) {
    assert.ok(!used.has(name), `${name} is retired`);
  }
  for (const source of ['src/components/MarketingPages.tsx', 'src/app/[locale]/parents/page.tsx']) {
    assert.doesNotMatch(await read(source), /05-rankings|06-social-family/, source);
  }
  for (const locale of locales) {
    for (const name of used) {
      const file = await readFile(new URL(`public/screenshots/${marketing.SCREENSHOT_SET}/${locale}/${name}`, root));
      // PNG header: width and height are the two 4-byte numbers from byte 16.
      assert.equal(file.readUInt32BE(16), 604, `${locale}/${name} width`);
      assert.equal(file.readUInt32BE(20), 1272, `${locale}/${name} height`);
    }
    for (const name of retired) {
      await assert.rejects(
        readFile(new URL(`public/screenshots/${marketing.SCREENSHOT_SET}/${locale}/${name}`, root)),
        {code: 'ENOENT'},
        `${locale}/${name}`
      );
    }
  }
});

test('/{locale}/features/streaks redirects permanently to the active-days guide', async () => {
  const config = await import(new URL('next.config.js', root));
  const redirects = await (config.default ?? config).redirects();
  for (const locale of locales) {
    const rule = redirects.find((item) => item.source === `/${locale}/features/streaks`);
    assert.ok(rule, locale);
    assert.equal(rule.destination, `/${locale}/features/active-days`);
    assert.equal(rule.permanent, true);
  }
});

test('internal links point to active-days, never to streaks', async () => {
  const template = await read('src/app/[locale]/features/[slug]/page.tsx');
  assert.doesNotMatch(template, /features\/streaks/);
  assert.match(template, /if \(slug === 'themes'\) return '\/features\/active-days';/);
  const guides = await read('src/app/[locale]/guides/page.tsx');
  assert.match(guides, /'active-days': 'progress'/);
  assert.doesNotMatch(guides, /\bstreaks:/);
});

// Rankings are switched off in the app (AppFeatureFlags.rankingsEnabled is
// false). Friends and challenges exist. "Ranglijst", "Rangliste",
// "classement", "clasificación" and "classifica" are the words per language.
const rankingWords = /leaderboard|ranking|league|ranglijst|rangliste|classement|clasificaci|classific|\bligas?\b|\bligues?\b|\bligen\b|\bleghe\b/i;

test('the leaderboards guide is gone in every locale', () => {
  assert.ok(!features.translatedFeatureLandingSlugs.includes('leaderboards'));
  for (const locale of locales) {
    assert.equal(features.getFeatureLandingPage(locale, 'leaderboards'), null, locale);
  }
});

test('no guide, marketing copy, support text, welcome mail or parents page claims rankings', async () => {
  for (const locale of locales) {
    for (const page of features.getFeatureLandingPages(locale)) {
      assert.doesNotMatch(JSON.stringify(page), rankingWords, `${locale}/features/${page.slug}`);
      assert.notEqual(page.screenshot, '05-rankings.png', `${locale}/${page.slug}`);
    }
    assert.doesNotMatch(JSON.stringify(marketing.getMarketingCopy(locale)), rankingWords, `marketing ${locale}`);
  }
  assert.ok(!marketing.screenshotNames.includes('05-rankings.png'));
  for (const path of [
    'src/app/[locale]/support/page.tsx',
    'src/lib/email-templates.mjs',
    'src/lib/parents-page.ts',
    'src/app/[locale]/features/[slug]/page.tsx',
    'src/app/[locale]/guides/page.tsx'
  ]) {
    assert.doesNotMatch(await read(path), rankingWords, path);
  }
});

// What each plan gives (checked against the app on 1 January 2027, app 1.0.13
// and 1.0.14; the words are those of the store description). Free is statistics
// by day and week up to 30 days back. Month, year, comparison, insights,
// long-term goals, more weekly goals, custom series, more reminders, more own
// skills and extra themes are Premium. A paid Family gives every member, up to
// 6, Premium and adds the tools for parents. A family group itself is free.
const planNames = {
  en: ['Family', 'Premium', 'Free'],
  nl: ['Familie', 'Premium', 'Gratis'],
  de: ['Familie', 'Premium', 'Kostenlos'],
  fr: ['Famille', 'Premium', 'Gratuit'],
  es: ['Familia', 'Premium', 'Gratis'],
  it: ['Famiglia', 'Premium', 'Gratis']
};
const themeWord = {nl: /thema/i, en: /theme/i, de: /Design/, fr: /thème/i, es: /tema/i, it: /tem[ai]/i};
const yearWord = {nl: /jaar/, en: /year/, de: /Jahr/, fr: /année/, es: /año/, it: /anno/};

test('the pricing page leads with Family and names what each plan gives, in every locale', () => {
  for (const locale of locales) {
    const {plans} = marketing.getMarketingCopy(locale).pricing;
    assert.deepEqual(plans.map((plan) => plan.name), planNames[locale], locale);
    assert.deepEqual(plans.map((plan) => plan.highlighted), [true, false, false], `${locale}: Family is the highlighted plan`);
    const [family, premium, free] = plans.map((plan) => plan.groups.flatMap((group) => group.features));
    assert.match(family[0], /Premium/, `${locale}: every member gets Premium`);
    assert.match(plans[0].description, /\b6\b/, `${locale}: up to 6 members`);
    assert.ok(premium.some((text) => yearWord[locale].test(text)), `${locale}: statistics by month and year are Premium`);
    assert.ok(premium.some((text) => themeWord[locale].test(text)), `${locale}: extra themes`);
    assert.match(free[0], /\b180\b/, `${locale}: more than 180 skills`);
    assert.ok(free.some((text) => /\b30\b/.test(text) && !yearWord[locale].test(text)), `${locale}: free statistics go back 30 days`);
    assert.equal(plans[2].groups.length, 2, `${locale}: free without and with an account`);
  }
});

test('the offers for search engines have the plan names and prices of the price page, in every locale', () => {
  for (const locale of locales) {
    const {offers} = marketing.softwareApplicationJsonLd(locale);
    const [family, premium, free] = planNames[locale];
    assert.deepEqual(offers.map((item) => item.name), [free, family, family, premium, premium], locale);
    for (const item of offers.slice(1)) {
      assert.ok(item.description.replace(',', '.').includes(item.price), `${locale}: ${item.description}`);
    }
  }
});

test('no page still says that Premium is only themes, or names compliments', async () => {
  // True until app 1.0.10. Compliments became encouragements, rewards and a
  // practice schedule in 1.0.13.
  const onlyThemes = /only adds extra themes|voegt alleen extra thema|bringt nur zusätzliche Designs|ajoute (?:seulement|uniquement) des thèmes|solo añade temas|aggiunge solo temi/i;
  const compliments = /\bcompliment|\bKompliment|\bcomplimenti\b|\bcumplidos?\b/i;
  for (const locale of locales) {
    const text = JSON.stringify(features.getFeatureLandingPages(locale)) + JSON.stringify(marketing.getMarketingCopy(locale));
    assert.doesNotMatch(text, onlyThemes, locale);
    assert.doesNotMatch(text, compliments, locale);
    assert.doesNotMatch(text, /\b185\b/, `${locale}: the list grows, say more than 180`);
  }
  for (const path of ['src/app/[locale]/support/page.tsx', 'src/lib/parents-page.ts']) {
    assert.doesNotMatch(await read(path), onlyThemes, path);
    assert.doesNotMatch(await read(path), compliments, path);
  }
});

test('the plans have the name that the app and the stores use, in every locale', async () => {
  // The paywall says "Familie", "Famille", "Familia" and "Famiglia".
  for (const locale of locales.filter((item) => item !== 'en')) {
    const text = JSON.stringify(features.getFeatureLandingPages(locale)) + JSON.stringify(marketing.getMarketingCopy(locale)) +
      (await read(`src/content/blog/${locale}.json`)) + (await read(`src/content/tips/${locale}.json`));
    // Google Family Link is a product of Google and keeps its name.
    assert.doesNotMatch(text, /\bFamily\b(?! Link)/, locale);
  }
});

test('no guide or pricing text says a timer technique, an own duration or the basic statistics need Premium', () => {
  const premiumClaim = [
    /Premium (?:unlocks|timer techniques|focus sessions)/i,
    /part of (?:the )?Premium/i,
    /belong to Premium/i,
    /Included with Premium/i
  ];
  for (const page of features.getFeatureLandingPages('en')) {
    for (const pattern of premiumClaim) {
      assert.doesNotMatch(JSON.stringify(page), pattern, `en/${page.slug}`);
    }
  }
  for (const locale of locales) {
    const text = JSON.stringify(features.getFeatureLandingPages(locale)) +
      JSON.stringify(marketing.getMarketingCopy(locale));
    assert.doesNotMatch(text, /\b78\b/, `${locale}: the catalog has more than 180 skills, not 78`);

    const [family, premium, free] = marketing.getMarketingCopy(locale).pricing.plans.map((plan) => plan.groups[0].features);
    const techniques = /Pomodoro|Deep Work|Flowtime|EMOM/;
    assert.match(free[0], techniques, `${locale}: the timer techniques are free, without an account`);
    for (const feature of [...family, ...premium]) {
      assert.doesNotMatch(feature, techniques, `${locale}: no paid plan claims a timer technique`);
    }
  }
});

test('the Deep Work guide sends visitors to the download page, not to Premium', async () => {
  const template = await read('src/app/[locale]/features/[slug]/page.tsx');
  assert.match(template, /if \(slug === 'family'\) return '\/pricing';/);
  assert.doesNotMatch(template, /deep-work-flowtime'\) return '\/pricing'/);
});

test('the support FAQ does not say that timer techniques depend on a plan', async () => {
  const support = await read('src/app/[locale]/support/page.tsx');
  assert.doesNotMatch(
    support,
    /depending on your plan|afhankelijk van je abonnement|je nach deinem Tarif|selon ta formule|dependiendo de tu plan|a seconda del tuo piano/
  );
  assert.doesNotMatch(support, /Premium adds more timer techniques|deeper statistics|meer timertechnieken/);
});

test('the language switcher sends an English-only guide to the guides list of the other language', async () => {
  const {languageSwitchTarget} = await loadModule('src/lib/language-switch.ts');
  const source = await read('src/lib/language-switch.ts');
  const listed = [...source.match(/englishOnlyGuideSlugs = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]);
  assert.deepEqual(listed, [...features.englishOnlyFeatureLandingSlugs], 'same list as feature-pages.ts');

  for (const slug of features.englishOnlyFeatureLandingSlugs) {
    for (const locale of locales.filter((item) => item !== 'en')) {
      assert.equal(languageSwitchTarget(`/en/features/${slug}`, locale), `/${locale}/guides`);
    }
    assert.equal(languageSwitchTarget(`/en/features/${slug}`, 'en'), `/en/features/${slug}`);
  }
  // Every other page keeps its path in the other language.
  assert.equal(languageSwitchTarget('/en/features/active-days', 'de'), '/de/features/active-days');
  assert.equal(languageSwitchTarget('/nl/pricing', 'fr'), '/fr/pricing');
  assert.equal(languageSwitchTarget('/nl', 'it'), '/it');
  assert.equal(languageSwitchTarget('/download', 'es'), '/es/download');
  // Edge cases: trailing slash, query or hash, a path without a locale prefix.
  assert.equal(languageSwitchTarget('/en/features/reading-timer/', 'nl'), '/nl/guides');
  assert.equal(languageSwitchTarget('/en/features/reading-timer?utm_source=x', 'de'), '/de/guides');
  assert.equal(languageSwitchTarget('/features/homework-timer', 'fr'), '/fr/guides');
  assert.equal(languageSwitchTarget('/en/pricing?ref=1#faq', 'it'), '/it/pricing?ref=1#faq');
  assert.equal(languageSwitchTarget('/', 'es'), '/es');

  const navbar = await read('src/components/Navbar.tsx');
  assert.match(navbar, /router\.push\(languageSwitchTarget\(pathname, newLocale\)\)/);
});

test('messages hold only what the site renders: the privacy and account-deletion pages', async () => {
  // The old landing-page keys (hero, howItWorks, painPoints, navbar, footer)
  // were rendered nowhere but still shipped to every visitor's browser, with
  // "78 skills", "unlock achievements" (the app has no achievements) and a
  // day-streak counter.
  for (const locale of locales) {
    const messages = JSON.parse(await read(`messages/${locale}.json`));
    assert.deepEqual(Object.keys(messages), ['privacy', 'deleteAccount'], locale);
    assert.doesNotMatch(JSON.stringify(messages.deleteAccount), /achievement|\b78\b/i, locale);
    assertNoStreak(JSON.stringify(messages.deleteAccount), `${locale} account deletion page`);
  }
});

test('the support page and the family guide state no minimum age of 13', async () => {
  // The terms and the privacy policy say SkillQuest is for adults and
  // children: below the age of consent of the country (13 to 16) a child needs
  // the permission of a parent. The FAQ answers used to say "aged 13 and up"
  // and "not designed or marketed as an app for young children".
  const support = await read('src/app/[locale]/support/page.tsx');
  const guides = await read('src/lib/feature-pages.ts');
  const oldClaims = [
    /aged 13 and up/i,
    /13 jaar en ouder/i,
    /ab 13 Jahren/i,
    /13 ans et plus/i,
    /a partir de 13 años/i,
    /13 años o más/i,
    /dai 13 anni in su/i,
    /not designed or marketed/i,
    /children under 13/i
  ];
  for (const claim of oldClaims) {
    assert.doesNotMatch(support, claim, 'support page');
    assert.doesNotMatch(guides, claim, 'feature guides');
  }
  // One answer per locale names the range of the age of consent.
  for (const range of ['13 en 16', '13 and 16', '13 und 16', '13 et 16', '13 y 16', '13 e 16']) {
    assert.ok(support.includes(range), `support page: ${range}`);
  }
  for (const range of ['13 tot 16', '13 to 16', '13 bis 16', '13 à 16', '13 a 16 años', '13 a 16 anni']) {
    assert.ok(guides.includes(range), `family guide: ${range}`);
  }
});

test('no guide calls the skill list fixed and no blog post says guest progress is lost', async () => {
  // Since app 1.0.13 you can add skills of your own, with an account: one for
  // free, up to 50 with Premium. The app also offers to add guest progress to
  // an account that is created later.
  const fixedList = /fixed list|vaste lijst|festen Liste|liste fixe|lista fija|lista fissa|elenco fisso/i;
  const lost = /does not (transfer|move)|verhuist niet mee|gaat niet over|wird nicht (auf|in) ein|ne se transfère pas|n'est pas transférée|no se transfiere|non vengono trasferiti/i;
  for (const locale of locales) {
    for (const page of features.getFeatureLandingPages(locale)) {
      assert.doesNotMatch(JSON.stringify(page), fixedList, `${locale}/${page.slug}`);
    }
    assert.doesNotMatch(await read(`src/content/blog/${locale}.json`), lost, `${locale} blog`);
  }
});
