import type {Metadata} from 'next';
import {routing} from '@/i18n/routing';

export type Locale = (typeof routing.locales)[number];

export const SITE_URL = 'https://www.skill-quest.app';
export const SUPPORT_EMAIL = 'hello@skill-quest.app';
// Canonical listing for structured data and search engines.
export const APP_STORE_LISTING_URL =
  'https://apps.apple.com/app/skillquest-skill-tracker/id6755604671';
// Store buttons carry an App Store Connect campaign token (ct), so installs
// from the website show up under Analytics -> Campaigns. pt is the provider ID.
export const APP_STORE_URL =
  'https://apps.apple.com/app/apple-store/id6755604671?pt=128291575&ct=website&mt=8';
export const ANDROID_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.skillquest.app';

// Subscription prices in euros. Copy gets them through PRICES[locale], which
// follows each language's notation (€ 3,99 in Dutch, 3,99 € in German, €3.99
// in English); structured data uses the plain numbers.
export const PRICE_AMOUNTS = {
  free: 0,
  premiumMonthly: 3.99,
  premiumYearly: 39.99,
  familyMonthly: 6.99,
  familyYearly: 69.99
} as const;

const localeNames: Record<Locale, string> = {
  nl: 'Nederlands',
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  es: 'Español',
  it: 'Italiano'
};

const localeToOg: Record<Locale, string> = {
  nl: 'nl_NL',
  en: 'en_US',
  de: 'de_DE',
  fr: 'fr_FR',
  es: 'es_ES',
  it: 'it_IT'
};

export const languageTags: Record<Locale, string> = {
  nl: 'nl-NL',
  en: 'en-US',
  de: 'de-DE',
  fr: 'fr-FR',
  es: 'es-ES',
  it: 'it-IT'
};

export function formatEuro(locale: Locale, amount: number) {
  return new Intl.NumberFormat(languageTags[locale], {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2
  }).format(amount);
}

export const PRICES = Object.fromEntries(
  routing.locales.map((locale) => [
    locale,
    Object.fromEntries(
      Object.entries(PRICE_AMOUNTS).map(([key, amount]) => [key, formatEuro(locale, amount)])
    )
  ])
) as Record<Locale, Record<keyof typeof PRICE_AMOUNTS, string>>;

// The eight app screens of the store listings of app 1.0.14, cut out of the raw
// phone captures (app repo, store_screenshots/raw/android/phone): only the app
// screen, 604x1272, without the status bar. The captions are the headlines of
// the store images. The site draws its own frame and shows the caption as text.
// The folder is named after the capture round. A new set gets a new folder, so
// a browser or the image optimizer never serves an old image under a new page.
export const SCREENSHOT_SET = '2027-01';

export const screenshotNames = [
  '01-home-progress.png',
  '02-focus-timer.png',
  '03-session-reward.png',
  '10-home-widget.png',
  '04-statistics.png',
  '08-family-progress.png',
  '09-practice-plan.png',
  '07-themes-profile.png'
] as const;

// Screens that need a subscription carry its name next to the caption.
export const screenshotSubscriptions: Partial<
  Record<(typeof screenshotNames)[number], 'family' | 'premium'>
> = {
  '04-statistics.png': 'premium',
  '08-family-progress.png': 'family',
  '09-practice-plan.png': 'family'
};

export type ScreenshotName = (typeof screenshotNames)[number];

export function screenshotPath(locale: string, name: ScreenshotName) {
  const safeLocale = isLocale(locale) ? locale : routing.defaultLocale;
  return `/screenshots/${SCREENSHOT_SET}/${safeLocale}/${name}`;
}

export function isLocale(value: string): value is Locale {
  return routing.locales.includes(value as Locale);
}

export function getMarketingCopy(locale: string): MarketingCopy {
  return marketingCopy[
    isLocale(locale) ? locale : routing.defaultLocale
  ] as MarketingCopy;
}

export function localizedPath(locale: Locale, path = '') {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}/${locale}${normalizedPath === '/' ? '' : normalizedPath}`;
}

/**
 * hreflang links for a page. `locales` lists the languages the page exists in
 * (default: all of them). x-default points at the default locale when the page
 * exists there, otherwise at the first listed locale.
 */
export function alternateLanguages(
  path = '',
  locales: readonly Locale[] = routing.locales
): Record<string, string> {
  const languages: Record<string, string> = Object.fromEntries(
    locales.map((locale) => [languageTags[locale], localizedPath(locale, path)])
  );
  const fallback = locales.includes(routing.defaultLocale)
    ? routing.defaultLocale
    : locales[0];
  if (fallback) {
    languages['x-default'] = localizedPath(fallback, path);
  }
  return languages;
}

export function createPageMetadata({
  locale,
  path = '',
  title,
  description,
  locales = routing.locales
}: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
  /** The languages this page exists in; hreflang and og:locale:alternate list only these. */
  locales?: readonly Locale[];
}): Metadata {
  const canonical = localizedPath(locale, path);

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: {
      canonical,
      languages: alternateLanguages(path, locales)
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'SkillQuest',
      locale: localeToOg[locale],
      alternateLocale: locales
        .filter((item) => item !== locale)
        .map((item) => localeToOg[item]),
      type: 'website',
      images: [
        {
          url: `${SITE_URL}/og/skillquest-og.png`,
          width: 1200,
          height: 630,
          alt: 'SkillQuest app preview'
        }
      ]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${SITE_URL}/og/skillquest-og.png`]
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

function offer(name: string, description: string, amount: keyof typeof PRICE_AMOUNTS) {
  return {
    '@type': 'Offer',
    name,
    description,
    price: String(PRICE_AMOUNTS[amount]),
    priceCurrency: 'EUR'
  };
}

export function softwareApplicationJsonLd(locale: Locale) {
  const copy = getMarketingCopy(locale);
  const [family, premium, free] = copy.pricing.plans;

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'SkillQuest - Skill Tracker',
    alternateName: 'SkillQuest',
    description: copy.meta.description,
    url: localizedPath(locale),
    image: `${SITE_URL}/og/skillquest-og.png`,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'iOS, Android',
    inLanguage: languageTags[locale],
    // The plan names and the period ("€ 6,99/maand") come from the price page.
    offers: [
      offer(free.name, free.cadence, 'free'),
      offer(family.name, family.price, 'familyMonthly'),
      offer(family.name, family.cadence, 'familyYearly'),
      offer(premium.name, premium.price, 'premiumMonthly'),
      offer(premium.name, premium.cadence, 'premiumYearly')
    ],
    downloadUrl: APP_STORE_LISTING_URL,
    sameAs: [APP_STORE_LISTING_URL, ANDROID_STORE_URL]
  };
}

export function faqJsonLd(items: ReadonlyArray<{question: string; answer: string}>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  };
}

export const marketingCopy = {
  en: {
    localeName: localeNames.en,
    meta: {
      title: 'SkillQuest | Build Skills With Focus Timers, XP, and Family Tools',
      description:
        'SkillQuest helps self-improvement users and families build skills with focus timers, XP, statistics, friends, challenges, and privacy-first sync.'
    },
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      download: 'Download',
      support: 'Support',
      cta: 'Get the app'
    },
    hero: {
      eyebrow: 'Live on the App Store and Google Play.',
      title: 'Every focused minute counts toward a skill',
      subtitle:
        'A skill tracker with built-in focus timers. Earn XP, collect active days, and see exactly where your practice time goes.',
      primaryCta: 'Download on the App Store',
      secondaryCta: 'Download for Android',
      tertiaryCta: 'Compare pricing',
      trust: ['Free to start', 'No ads', 'Privacy-first sync']
    },
    audiences: {
      heading: 'One skill tracker for personal growth and guided family practice',
      items: [
        {
          title: 'For self-improvement',
          body:
            'Track study, training, creative work, reading, coding, music practice, and any habit you want to strengthen.'
        },
        {
          title: 'For parents',
          body:
            'Create structure around practice time, support children with timers, and keep progress visible without turning it into pressure.'
        }
      ]
    },
    familySupport: {
      badge: 'Family subscription',
      heading: 'Give children structure without taking over their progress',
      body:
        'With the Family plan, parents can make a practice schedule, start the timer on their own phone, and see what their child practiced. That gives families a shared rhythm: the child knows what to work on, and parents can support the routine without guessing.',
      items: [
        {
          title: 'See what your child practiced',
          body:
            'Look at full statistics and a weekly report, so conversations about school, sports, music, or creative work are based on visible effort.'
        },
        {
          title: 'Start the timer on your own phone',
          body:
            'Begin a session when it is time to practice. The time counts for your child, not for you.'
        },
        {
          title: 'Work toward a goal',
          body:
            'Set a goal, agree on a reward, make a practice schedule, and send an encouragement when it goes well.'
        },
        {
          title: 'Premium for every member',
          body:
            `Family includes Premium for up to 6 members, you included, for ${PRICES.en.familyMonthly}/month or ${PRICES.en.familyYearly}/year.`
        }
      ],
      note:
        'A family group is free and shows parents how long each child practiced in the last 7 days. The tools above need a Family subscription.',
      cta: 'View Family plan',
      imageAlt:
        'Screenshot of a child’s practice schedule and rewards in SkillQuest'
    },
    product: {
      heading: 'Real progress, not another vague habit list',
      body:
        'SkillQuest connects timers, skills, XP, active days, stats, friends, challenges, and family features in one focused mobile app.',
      captions: [
        'Watch your skills grow',
        'Start with ten minutes',
        'Every minute counts',
        'Practice time on your home screen',
        'Discover your practice rhythm',
        'Track your child’s progress',
        'Make a practice schedule together',
        'Choose a style that suits you'
      ],
      subscriptionLabels: {
        family: 'Family subscription',
        premium: 'With Premium'
      }
    },
    benefits: {
      heading: 'What users come back for',
      items: [
        {
          title: 'Focus timers for skills',
          body:
            'Start a session for the skill you are building and keep the effort tied to real progress.'
        },
        {
          title: 'XP, levels, and active days',
          body:
            'XP and levels grow with every full minute of practice. Active days come with a free account.'
        },
        {
          title: 'Statistics by skill',
          body:
            'See your time by day and week for free. Month and year come with Premium.'
        },
        {
          title: 'Social and family motivation',
          body:
            'Add friends or practice as a family. Adults can also challenge each other.'
        },
        {
          title: 'Themes and personalization',
          body:
            'Customize the experience while keeping the core workflow simple and repeatable.'
        },
        {
          title: 'Guest Mode',
          body:
            'Try the app immediately before creating an account or syncing progress.'
        }
      ]
    },
    pricingPreview: {
      heading: 'Simple subscription choices',
      body:
        `Family adds tools for parents and Premium for up to 6 members, for ${PRICES.en.familyMonthly}/month or ${PRICES.en.familyYearly}/year. Premium adds full statistics, insights, more goals, and extra themes, for ${PRICES.en.premiumMonthly}/month or ${PRICES.en.premiumYearly}/year.`,
      cta: 'See plans'
    },
    trust: {
      heading: 'Built for trust before scale',
      items: [
        'Read about app changes on the “What’s new” page.',
        'Available on the App Store and Google Play.',
        'Support is available at hello@skill-quest.app.',
        'Account deletion and privacy pages are linked from every locale.'
      ]
    },
    lead: {
      badge: 'Newsletter',
      heading: 'Subscribe to the newsletter',
      subheading: 'Now and then an email about new features in SkillQuest and tips for building skills, for yourself or with your kids.',
      placeholder: 'you@example.com',
      emailLabel: 'Email address',
      submit: 'Subscribe',
      submitting: 'Sending...',
      submitted: 'Almost done',
      success: 'Check your inbox and confirm with the link in the email.',
      rateLimited: "You've tried a few times already. Try again in an hour.",
      busy: "We can't send any more confirmation emails today. Try again tomorrow.",
      invalidEmail: 'Enter a valid email address.',
      error: 'Something went wrong. Try again.',
      privacy: 'No spam. Every newsletter has a link to unsubscribe.',
      privacyLink: 'How we handle your data'
    },
    finalCta: {
      heading: 'Start building the skills you keep meaning to practice',
      body:
        'Download SkillQuest on the App Store or Google Play.',
      primary: 'Download on the App Store',
      secondary: 'Download for Android'
    },
    footer: {
      description:
        'SkillQuest helps people and families turn focused practice into visible skill growth.',
      product: 'Product',
      resources: 'Resources',
      legal: 'Legal',
      download: 'Download',
      features: 'Features',
      pricing: 'Pricing',
      support: 'Support',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      deleteAccount: 'Account deletion',
      changePassword: 'Change password',
      changelog: "What's new",
      guides: 'Guides'
    },
    download: {
      metaTitle: 'Download SkillQuest | App Store and Google Play',
      metaDescription:
        'Download SkillQuest on the App Store or Google Play.',
      title: 'Download SkillQuest',
      subtitle:
        'SkillQuest is available on the App Store and Google Play.',
      iosTitle: 'iPhone and iPad',
      iosStatus: 'Available now on the App Store',
      iosBody:
        'Download the live iOS release and start tracking skills, timers, XP, stats, friends, and family tools.',
      iosCta: 'Open App Store',
      androidTitle: 'Android',
      androidStatus: 'Available now on Google Play',
      androidBody:
        'Download the Android app and start practicing with timers, XP, and stats.',
      androidCta: 'Download for Android',
      qrIos: 'On a computer? Scan with your iPhone or iPad to open the App Store.',
      qrAndroid: 'On a computer? Scan with your Android phone to open this page there.',
      screenshotsHeading: 'See the app before you install',
      screenshotsBody:
        'These screenshots are generated from the real SkillQuest app using clean demo data.',
      finalHeading: 'Choose your platform',
      finalBody:
        'iOS and Android users can install now.'
    },
    pricing: {
      metaTitle: 'SkillQuest Pricing | Family and Premium',
      metaDescription:
        `Family: help your child practice, with Premium for up to 6 members, for ${PRICES.en.familyMonthly}/month. Premium for yourself: ${PRICES.en.premiumMonthly}/month. Start for free.`,
      title: 'SkillQuest pricing',
      subtitle:
        'Start for free, without an account. Choose Family to help your child practice, or Premium for yourself.',
      billingNote:
        'Subscriptions are managed through the App Store or Google Play. The store shows the price for your country.',
      plans: [
        {
          name: 'Family',
          badge: 'Best for families',
          price: `${PRICES.en.familyMonthly}/month`,
          cadence: `${PRICES.en.familyYearly}/year`,
          description:
            'For parents who want to help their child practice. For up to 6 members.',
          note: 'For two people, Family already costs less than two Premium subscriptions.',
          groups: [
            {
              title: '',
              features: [
                'Premium for every family member',
                'Start the timer on your own phone, and the time counts for your child',
                'See your child’s full statistics and a weekly report',
                'Set goals for your child',
                'Send an encouragement, agree on a reward and make a practice schedule',
                'Get a message after your child has practiced for 5 minutes or more, if you switch it on'
              ]
            }
          ],
          highlighted: true
        },
        {
          name: 'Premium',
          badge: '',
          price: `${PRICES.en.premiumMonthly}/month`,
          cadence: `${PRICES.en.premiumYearly}/year`,
          description:
            'For yourself: look further back, set more goals and save your own series.',
          note: '',
          groups: [
            {
              title: '',
              features: [
                'Everything in Free',
                'Statistics by month and year, compared with the period before',
                'Insights: your practice calendar, your records and when you practice most',
                'A weekly goal for every skill you practice, and long-term goals such as 100 hours of piano',
                'Custom series: save your own rounds and breaks, such as 4 × 25 minutes',
                'More reminders, more skills of your own and extra themes'
              ]
            }
          ],
          highlighted: false
        },
        {
          name: 'Free',
          badge: '',
          price: PRICES.en.free,
          cadence: 'Start immediately',
          description:
            'Everything you need to practice and see your progress. You can start without an account.',
          note: '',
          groups: [
            {
              title: 'Without an account',
              features: [
                'More than 180 skills and six timer techniques, including Pomodoro and Deep Work',
                'XP and levels',
                'Your statistics by day and week, up to 30 days back',
                'A weekly goal for one skill',
                'A practice reminder at the time you choose',
                'A home screen widget with today’s minutes and a button that opens your timer'
              ]
            },
            {
              title: 'With a free account',
              features: [
                'Your progress on more than one device',
                'A practice log: a list of your sessions from the last 30 days',
                'Active days: a day with 10 minutes of practice counts, and your total never resets',
                'One skill of your own, with its own name and icon',
                'Themes and timer styles to unlock',
                'Friends (for a child only with a parent’s permission), and challenges for adults',
                'A family group where parents can see how long each child practiced in the last 7 days'
              ]
            }
          ],
          highlighted: false
        }
      ],
      faq: [
        {
          question: 'Can I start without paying?',
          answer:
            'Yes. Timers, skills, XP, levels, and statistics by day and week (up to 30 days back) are free, even without an account. With a free account you also get active days, friends (for a child only with a parent’s permission), and challenges for adults.'
        },
        {
          question: 'How much does a subscription cost?',
          answer:
            `Family is ${PRICES.en.familyMonthly} per month or ${PRICES.en.familyYearly} per year. Premium is ${PRICES.en.premiumMonthly} per month or ${PRICES.en.premiumYearly} per year. The store shows the price for your country.`
        },
        {
          question: 'What is the difference between Premium and Family?',
          answer:
            'Premium is for one person. Family is for up to 6 members: everyone gets Premium, and parents get extra tools to help their child practice.'
        },
        {
          question: 'How do I cancel?',
          answer:
            'Subscriptions are managed by the App Store or Google Play. You can cancel through the store account that started the subscription.'
        }
      ]
    },
    featuresPage: {
      metaTitle: 'SkillQuest Features | Focus Timers, XP, Stats, Friends, Family',
      metaDescription:
        'Explore SkillQuest features for skill tracking, focus timers, XP, levels, statistics, friends, challenges, family tools, Guest Mode, and privacy-first sync.',
      title: 'Features that turn practice into progress',
      subtitle:
        'SkillQuest is built around the loop that matters: choose a skill, focus, earn XP, review progress, and come back tomorrow.',
      sections: [
        {
          title: 'Track any skill',
          body:
            'Use SkillQuest for studying, sports, music practice, reading, coding, creative work, or habits you want to strengthen.'
        },
        {
          title: 'Focus timers',
          body:
            'Use Pomodoro, 52-17, Deep Work, Flowtime, Until Time, or EMOM. All six are free. With Premium you can also save your own series of rounds and breaks.'
        },
        {
          title: 'Progress you can inspect',
          body:
            'XP, levels, and charts show what you actually practiced. A free account adds active days and your sessions of the last 30 days. Day and week charts are free. Month and year come with Premium.'
        },
        {
          title: 'Motivation with boundaries',
          body:
            'Friends and Family tools help you keep going. Challenges are for adults, and a child has friends only when a parent allows it.'
        },
        {
          title: 'Parent-guided practice',
          body:
            'With Family, parents can start a timer for a child, see full statistics, agree on goals and rewards, and make a practice schedule. Every member gets Premium.'
        }
      ]
    }
  },
  nl: {
    localeName: localeNames.nl,
    meta: {
      title: 'SkillQuest | Bouw vaardigheden op met focustimers, XP en familie-tools',
      description:
        'SkillQuest helpt gebruikers en families vaardigheden op te bouwen met focustimers, XP, statistieken, vrienden, uitdagingen en privacygerichte sync.'
    },
    nav: {
      features: 'Functies',
      pricing: 'Prijzen',
      download: 'Download',
      support: 'Support',
      cta: 'Download de app'
    },
    hero: {
      eyebrow: 'Live in de App Store en op Google Play.',
      title: 'Elke minuut focus telt mee voor een vaardigheid',
      subtitle:
        'Een skill tracker met ingebouwde focustimers. Verdien XP, verzamel actieve dagen en zie precies waar je oefentijd heen gaat.',
      primaryCta: 'Download in de App Store',
      secondaryCta: 'Download voor Android',
      tertiaryCta: 'Vergelijk prijzen',
      trust: ['Gratis starten', 'Geen advertenties', 'Privacygerichte sync']
    },
    audiences: {
      heading: 'Eén skill tracker voor persoonlijke groei en begeleid oefenen in je familie',
      items: [
        {
          title: 'Voor persoonlijke groei',
          body:
            'Houd je tijd bij voor studie, training, creatief werk, lezen, programmeren, muziek en elke gewoonte die je wilt versterken.'
        },
        {
          title: 'Voor ouders',
          body:
            'Breng structuur in oefentijd, ondersteun kinderen met timers en maak voortgang zichtbaar zonder extra druk.'
        }
      ]
    },
    familySupport: {
      badge: 'Familieabonnement',
      heading: 'Geef kinderen structuur zonder hun voortgang over te nemen',
      body:
        'Met het familieabonnement kunnen ouders een oefenschema maken, de timer op hun eigen telefoon starten en zien wat hun kind heeft geoefend. Zo krijgt de familie een gedeeld ritme: het kind weet waar het aan werkt en ouders kunnen de routine ondersteunen zonder te hoeven gokken.',
      items: [
        {
          title: 'Zie wat je kind heeft geoefend',
          body:
            'Bekijk de volledige statistieken en een weekrapport, zodat gesprekken over school, sport, muziek of creatief werk gebaseerd zijn op zichtbare inzet.'
        },
        {
          title: 'Start de timer op je eigen telefoon',
          body:
            'Begin een sessie als het tijd is om te oefenen. De tijd telt voor je kind, niet voor jou.'
        },
        {
          title: 'Werk naar een doel',
          body:
            'Stel een doel in, spreek een beloning af, maak een oefenschema en stuur een aanmoediging als het goed gaat.'
        },
        {
          title: 'Premium voor elk familielid',
          body:
            `Met Familie krijgen maximaal 6 leden Premium, jijzelf meegerekend, voor ${PRICES.nl.familyMonthly}/maand of ${PRICES.nl.familyYearly}/jaar.`
        }
      ],
      note:
        'Een familiegroep is gratis en laat ouders zien hoe lang elk kind de afgelopen 7 dagen heeft geoefend. Voor de functies hierboven heb je een familieabonnement nodig.',
      cta: 'Bekijk Familie',
      imageAlt:
        'Screenshot van het oefenschema en de beloningen van een kind in SkillQuest'
    },
    product: {
      heading: 'Echte voortgang, geen vage gewoontelijst',
      body:
        'SkillQuest combineert timers, vaardigheden, XP, actieve dagen, statistieken, vrienden, uitdagingen en familie-tools in één overzichtelijke mobiele app.',
      captions: [
        'Zie je vaardigheden groeien',
        'Begin met tien minuten',
        'Elke minuut telt mee',
        'Je oefentijd op je beginscherm',
        'Ontdek je oefenritme',
        'Volg de groei van je kind',
        'Maak samen een oefenschema',
        'Kies een stijl die bij je past'
      ],
      subscriptionLabels: {
        family: 'Familieabonnement',
        premium: 'Met Premium'
      }
    },
    benefits: {
      heading: 'Waarom gebruikers terugkomen',
      items: [
        {
          title: 'Focustimers per vaardigheid',
          body:
            'Start een sessie voor de vaardigheid waaraan je werkt en koppel inzet aan echte voortgang.'
        },
        {
          title: 'XP, levels en actieve dagen',
          body:
            'Je XP en levels groeien met elke volle minuut die je oefent. Met een gratis account verzamel je ook actieve dagen.'
        },
        {
          title: 'Statistieken per vaardigheid',
          body:
            'Bekijk gratis je tijd per dag en week. Per maand en jaar kan dat met Premium.'
        },
        {
          title: 'Motivatie van vrienden en familie',
          body:
            'Voeg vrienden toe of oefen samen met je familie. Volwassenen kunnen elkaar ook uitdagen.'
        },
        {
          title: 'Thema’s en personalisatie',
          body:
            'Pas de app aan je smaak aan, terwijl oefenen net zo eenvoudig blijft.'
        },
        {
          title: 'Gastmodus',
          body:
            'Probeer de app direct voordat je een account maakt of voortgang synchroniseert.'
        }
      ]
    },
    pricingPreview: {
      heading: 'Eenvoudige abonnementen',
      body:
        `Familie geeft ouders extra hulpmiddelen en maximaal 6 leden Premium, voor ${PRICES.nl.familyMonthly}/maand of ${PRICES.nl.familyYearly}/jaar. Premium geeft je volledige statistieken, inzichten, meer doelen en extra thema’s, voor ${PRICES.nl.premiumMonthly}/maand of ${PRICES.nl.premiumYearly}/jaar.`,
      cta: 'Bekijk plannen'
    },
    trust: {
      heading: 'Gebouwd voor vertrouwen',
      items: [
        'Lees over appwijzigingen op de pagina “Wat is er nieuw”.',
        'Beschikbaar in de App Store en op Google Play.',
        'Support is bereikbaar via hello@skill-quest.app.',
        'Privacy en accountverwijdering zijn in elke taal gelinkt.'
      ]
    },
    lead: {
      badge: 'Nieuwsbrief',
      heading: 'Schrijf je in voor de nieuwsbrief',
      subheading: 'Af en toe een e-mail over nieuwe functies in SkillQuest en tips om vaardigheden op te bouwen, voor jezelf of samen met je kinderen.',
      placeholder: 'jij@voorbeeld.nl',
      emailLabel: 'E-mailadres',
      submit: 'Inschrijven',
      submitting: 'Versturen...',
      submitted: 'Bijna klaar',
      success: 'Kijk in je inbox en bevestig je inschrijving met de link in de e-mail.',
      rateLimited: 'Je hebt het al een paar keer geprobeerd. Probeer het over een uur opnieuw.',
      busy: 'We kunnen vandaag geen bevestigingsmails meer versturen. Probeer het morgen opnieuw.',
      invalidEmail: 'Vul een geldig e-mailadres in.',
      error: 'Er ging iets mis. Probeer het opnieuw.',
      privacy: 'Geen spam. In elke nieuwsbrief kun je je afmelden.',
      privacyLink: 'Zo gaan we om met je gegevens'
    },
    finalCta: {
      heading: 'Begin met de vaardigheden die je al zo lang wilt oefenen',
      body:
        'Download SkillQuest in de App Store of op Google Play.',
      primary: 'Download in de App Store',
      secondary: 'Download voor Android'
    },
    footer: {
      description:
        'SkillQuest helpt mensen en families om gefocuste oefentijd om te zetten in zichtbare groei van hun vaardigheden.',
      product: 'Product',
      resources: 'Bronnen',
      legal: 'Juridisch',
      download: 'Download',
      features: 'Functies',
      pricing: 'Prijzen',
      support: 'Support',
      privacy: 'Privacybeleid',
      terms: 'Gebruiksvoorwaarden',
      deleteAccount: 'Account verwijderen',
      changePassword: 'Wachtwoord wijzigen',
      changelog: 'Wat is er nieuw',
      guides: 'Guides'
    },
    download: {
      metaTitle: 'Download SkillQuest | App Store en Google Play',
      metaDescription:
        'Download SkillQuest in de App Store of op Google Play.',
      title: 'Download SkillQuest',
      subtitle:
        'SkillQuest is beschikbaar in de App Store en op Google Play.',
      iosTitle: 'iPhone en iPad',
      iosStatus: 'Nu beschikbaar in de App Store',
      iosBody:
        'Download de app voor iPhone en iPad en begin met vaardigheden, timers, XP, statistieken, vrienden en familie-tools.',
      iosCta: 'Open App Store',
      androidTitle: 'Android',
      androidStatus: 'Nu beschikbaar op Google Play',
      androidBody:
        'Download de Android-app en oefen met timers, XP en statistieken.',
      androidCta: 'Download voor Android',
      qrIos: 'Zit je achter de computer? Scan dan met je iPhone of iPad om de App Store te openen.',
      qrAndroid: 'Zit je achter de computer? Scan dan met je Android-telefoon om deze pagina daar te openen.',
      screenshotsHeading: 'Bekijk de app voordat je installeert',
      screenshotsBody:
        'Deze screenshots komen uit de echte SkillQuest-app met schone demodata.',
      finalHeading: 'Kies je platform',
      finalBody:
        'iOS- en Android-gebruikers kunnen nu installeren.'
    },
    pricing: {
      metaTitle: 'Prijzen van SkillQuest | Familie en Premium',
      metaDescription:
        `Familie: help je kind met oefenen, met Premium voor maximaal 6 leden, voor ${PRICES.nl.familyMonthly} per maand. Premium voor jezelf: ${PRICES.nl.premiumMonthly} per maand. Begin gratis.`,
      title: 'Prijzen van SkillQuest',
      subtitle:
        'Begin gratis, zonder account. Kies Familie om je kind te helpen oefenen, of Premium voor jezelf.',
      billingNote:
        'Abonnementen worden beheerd via de App Store of Google Play. De winkel toont de prijs voor jouw land.',
      plans: [
        {
          name: 'Familie',
          badge: 'Beste keuze voor families',
          price: `${PRICES.nl.familyMonthly}/maand`,
          cadence: `${PRICES.nl.familyYearly}/jaar`,
          description:
            'Voor ouders die hun kind willen helpen oefenen. Voor maximaal 6 leden.',
          note: 'Voor twee personen is Familie al goedkoper dan twee keer Premium.',
          groups: [
            {
              title: '',
              features: [
                'Premium voor elk familielid',
                'Start de timer op je eigen telefoon en de tijd telt voor je kind',
                'Bekijk de volledige statistieken van je kind en een weekrapport',
                'Stel doelen in voor je kind',
                'Stuur een aanmoediging, spreek een beloning af en maak een oefenschema',
                'Ontvang een bericht nadat je kind 5 minuten of langer heeft geoefend, als je dat aanzet'
              ]
            }
          ],
          highlighted: true
        },
        {
          name: 'Premium',
          badge: '',
          price: `${PRICES.nl.premiumMonthly}/maand`,
          cadence: `${PRICES.nl.premiumYearly}/jaar`,
          description:
            'Voor jezelf: kijk verder terug, stel meer doelen en bewaar je eigen reeksen.',
          note: '',
          groups: [
            {
              title: '',
              features: [
                'Alles wat gratis is',
                'Statistieken per maand en jaar, vergeleken met de periode ervoor',
                'Inzichten: je oefenkalender, je records en wanneer je het meest oefent',
                'Een weekdoel voor elke vaardigheid die je oefent, en langetermijndoelen zoals 100 uur piano',
                'Eigen reeks: bewaar je eigen rondes en pauzes, zoals 4 × 25 minuten',
                'Meer herinneringen, meer eigen vaardigheden en extra thema’s'
              ]
            }
          ],
          highlighted: false
        },
        {
          name: 'Gratis',
          badge: '',
          price: PRICES.nl.free,
          cadence: 'Direct starten',
          description:
            'Alles wat je nodig hebt om te oefenen en je voortgang te zien. Je kunt beginnen zonder account.',
          note: '',
          groups: [
            {
              title: 'Zonder account',
              features: [
                'Meer dan 180 vaardigheden en zes timertechnieken, waaronder Pomodoro en Deep Work',
                'XP en levels',
                'Je statistieken per dag en per week, tot 30 dagen terug',
                'Een weekdoel voor één vaardigheid',
                'Een oefenherinnering op de tijd die jij kiest',
                'Een widget op je beginscherm met de minuten van vandaag en een knop die je timer opent'
              ]
            },
            {
              title: 'Met een gratis account',
              features: [
                'Je voortgang op meer dan één apparaat',
                'Een oefenlogboek: een lijst met je sessies van de laatste 30 dagen',
                'Actieve dagen: een dag met 10 minuten oefenen telt mee en je totaal wordt nooit gereset',
                'Eén eigen vaardigheid, met een eigen naam en icoon',
                'Thema’s en timerstijlen om te ontgrendelen',
                'Vrienden (voor een kind alleen met toestemming van een ouder) en uitdagingen voor volwassenen',
                'Een familiegroep waarin ouders zien hoe lang elk kind de afgelopen 7 dagen heeft geoefend'
              ]
            }
          ],
          highlighted: false
        }
      ],
      faq: [
        {
          question: 'Kan ik gratis starten?',
          answer:
            'Ja. Timers, vaardigheden, XP, levels en statistieken per dag en week (tot 30 dagen terug) zijn gratis, ook zonder account. Met een gratis account krijg je ook actieve dagen, vrienden (voor een kind alleen met toestemming van een ouder) en uitdagingen voor volwassenen.'
        },
        {
          question: 'Hoeveel kost een abonnement?',
          answer:
            `Familie kost ${PRICES.nl.familyMonthly} per maand of ${PRICES.nl.familyYearly} per jaar. Premium kost ${PRICES.nl.premiumMonthly} per maand of ${PRICES.nl.premiumYearly} per jaar. De winkel toont de prijs voor jouw land.`
        },
        {
          question: 'Wat is het verschil tussen Premium en Familie?',
          answer:
            'Premium is voor één persoon. Familie is voor maximaal 6 leden: iedereen krijgt Premium, en ouders krijgen extra functies om hun kind te helpen oefenen.'
        },
        {
          question: 'Hoe annuleer ik?',
          answer:
            'Abonnementen worden beheerd door de App Store of Google Play. Annuleren doe je via het store-account waarmee het abonnement is gestart.'
        }
      ]
    },
    featuresPage: {
      metaTitle: 'SkillQuest-functies | Focustimers, XP, statistieken, vrienden, familie',
      metaDescription:
        'Ontdek de functies van SkillQuest: vaardigheden bijhouden, focustimers, XP, levels, statistieken, vrienden, uitdagingen, familie-tools en een gastmodus.',
      title: 'Functies die oefenen omzetten in voortgang',
      subtitle:
        'SkillQuest draait om een vast ritme: kies een vaardigheid, focus, verdien XP, bekijk je voortgang en kom morgen terug.',
      sections: [
        {
          title: 'Volg elke vaardigheid',
          body:
            'Gebruik SkillQuest voor studie, sport, muziek, lezen, programmeren, creatief werk of gewoontes die je wilt versterken.'
        },
        {
          title: 'Focustimers',
          body:
            'Gebruik Pomodoro, 52-17, Deep Work, Flowtime, Tot tijdstip of EMOM. Alle zes zijn gratis. Met Premium kun je ook een eigen reeks van rondes en pauzes bewaren.'
        },
        {
          title: 'Voortgang die je kunt inspecteren',
          body:
            'XP, levels en grafieken laten zien wat je echt hebt geoefend. Met een gratis account zie je ook je actieve dagen en je sessies van de laatste 30 dagen. Grafieken per dag en week zijn gratis. Per maand en jaar horen ze bij Premium.'
        },
        {
          title: 'Motivatie met grenzen',
          body:
            'Vrienden en de hulpmiddelen van Familie helpen je om het vol te houden. Uitdagingen zijn voor volwassenen, en een kind kan alleen vrienden toevoegen als een ouder dat goedvindt.'
        },
        {
          title: 'Ouderbegeleide oefentijd',
          body:
            'Met Familie kunnen ouders een timer voor een kind starten, de volledige statistieken bekijken, doelen en beloningen afspreken en een oefenschema maken. Elk familielid krijgt Premium.'
        }
      ]
    }
  },
  de: {
    localeName: localeNames.de,
    meta: {
      title: 'SkillQuest | Fähigkeiten aufbauen mit Fokus-Timern, XP und Familie',
      description:
        'SkillQuest hilft dir und deiner Familie, Fähigkeiten aufzubauen: mit Fokus-Timern, XP, Statistiken, Freunden und Herausforderungen.'
    },
    nav: {
      features: 'Funktionen',
      pricing: 'Preise',
      download: 'Download',
      support: 'Support',
      cta: 'App laden'
    },
    hero: {
      eyebrow: 'Live im App Store und bei Google Play.',
      title: 'Jede fokussierte Minute zählt für eine Fähigkeit',
      subtitle:
        'Ein Skill-Tracker mit integrierten Fokus-Timern. Sammle XP und aktive Tage und sieh genau, wohin deine Übungszeit fließt.',
      primaryCta: 'Im App Store laden',
      secondaryCta: 'Für Android herunterladen',
      tertiaryCta: 'Preise vergleichen',
      trust: ['Kostenlos starten', 'Keine Werbung', 'Datenschutzorientierte Sync']
    },
    audiences: {
      heading: 'Ein Skill-Tracker für deine persönliche Entwicklung und fürs Üben in der Familie',
      items: [
        {
          title: 'Für persönliche Entwicklung',
          body:
            'Verfolge Lernen, Training, kreative Arbeit, Lesen, Programmieren, Musik und jede Gewohnheit, die du stärken willst.'
        },
        {
          title: 'Für Eltern',
          body:
            'Gib Übungszeit Struktur, unterstütze Kinder mit Timern und mache Fortschritt sichtbar, ohne zusätzlichen Druck zu erzeugen.'
        }
      ]
    },
    familySupport: {
      badge: 'Familienabo',
      heading: 'Gib Kindern Struktur, ohne ihren Fortschritt zu übernehmen',
      body:
        'Mit dem Familienabo können Eltern einen Übungsplan erstellen, den Timer auf ihrem eigenen Handy starten und sehen, was ihr Kind geübt hat. So bekommt die Familie einen gemeinsamen Rhythmus: Das Kind weiß, woran es arbeitet, und Eltern können die Routine unterstützen, ohne zu raten.',
      items: [
        {
          title: 'Sehen, was dein Kind geübt hat',
          body:
            'Sieh dir die vollständigen Statistiken und einen Wochenbericht an, damit Gespräche über Schule, Sport, Musik oder kreative Arbeit auf sichtbarem Einsatz basieren.'
        },
        {
          title: 'Den Timer auf dem eigenen Handy starten',
          body:
            'Starte eine Sitzung, wenn das Üben ansteht. Die Zeit zählt für dein Kind, nicht für dich.'
        },
        {
          title: 'Auf ein Ziel hinarbeiten',
          body:
            'Lege ein Ziel fest, vereinbare eine Belohnung, erstelle einen Übungsplan und sende eine Ermutigung, wenn es gut läuft.'
        },
        {
          title: 'Premium für jedes Mitglied',
          body:
            `Das Familienabo enthält Premium für bis zu 6 Mitglieder, dich eingeschlossen. Es kostet ${PRICES.de.familyMonthly}/Monat oder ${PRICES.de.familyYearly}/Jahr.`
        }
      ],
      note:
        'Eine Familiengruppe ist kostenlos und zeigt Eltern, wie lange jedes Kind in den letzten 7 Tagen geübt hat. Für die Funktionen oben brauchst du ein Familienabo.',
      cta: 'Familienabo ansehen',
      imageAlt:
        'Screenshot mit dem Übungsplan und den Belohnungen eines Kindes in SkillQuest'
    },
    product: {
      heading: 'Echter Fortschritt statt vager Gewohnheitsliste',
      body:
        'SkillQuest verbindet Timer, Fähigkeiten, XP, aktive Tage, Statistiken, Freunde, Herausforderungen und Familienfunktionen in einer übersichtlichen mobilen App.',
      captions: [
        'Sieh deine Fähigkeiten wachsen',
        'Fang mit zehn Minuten an',
        'Jede Minute zählt',
        'Deine Übungszeit auf dem Startbildschirm',
        'Entdecke deinen Übungsrhythmus',
        'Sieh, wie dein Kind vorankommt',
        'Macht zusammen einen Übungsplan',
        'Wähle einen Stil, der zu dir passt'
      ],
      subscriptionLabels: {
        family: 'Familienabo',
        premium: 'Mit Premium'
      }
    },
    benefits: {
      heading: 'Warum Nutzer zurückkommen',
      items: [
        {
          title: 'Fokus-Timer für Fähigkeiten',
          body:
            'Starte eine Sitzung für die Fähigkeit, an der du arbeitest, und verbinde deinen Einsatz mit echtem Fortschritt.'
        },
        {
          title: 'XP, Levels und aktive Tage',
          body:
            'XP und Levels wachsen mit jeder vollen Minute, die du übst. Aktive Tage gibt es mit einem kostenlosen Konto.'
        },
        {
          title: 'Statistiken pro Fähigkeit',
          body:
            'Sieh dir deine Zeit nach Tag und Woche kostenlos an. Monat und Jahr gibt es mit Premium.'
        },
        {
          title: 'Soziale und Familienmotivation',
          body:
            'Füge Freunde hinzu oder übe zusammen mit deiner Familie. Erwachsene können sich auch gegenseitig herausfordern.'
        },
        {
          title: 'Designs und Personalisierung',
          body:
            'Gestalte die App nach deinem Geschmack, während der Ablauf einfach und immer gleich bleibt.'
        },
        {
          title: 'Gastmodus',
          body:
            'Teste die App sofort, bevor du ein Konto erstellst oder Fortschritt synchronisierst.'
        }
      ]
    },
    pricingPreview: {
      heading: 'Einfache Abos',
      body:
        `Familie: Funktionen für Eltern und Premium für bis zu 6 Mitglieder, für ${PRICES.de.familyMonthly}/Monat oder ${PRICES.de.familyYearly}/Jahr. Premium: vollständige Statistiken, Einblicke, mehr Ziele und zusätzliche Designs, für ${PRICES.de.premiumMonthly}/Monat oder ${PRICES.de.premiumYearly}/Jahr.`,
      cta: 'Pläne ansehen'
    },
    trust: {
      heading: 'Erst Vertrauen, dann Wachstum',
      items: [
        'Lies auf der Seite „Neuigkeiten“, was sich in der App geändert hat.',
        'Verfügbar im App Store und bei Google Play.',
        'Support gibt es über hello@skill-quest.app.',
        'Datenschutz und Kontolöschung sind in jeder Sprache verlinkt.'
      ]
    },
    lead: {
      badge: 'Newsletter',
      heading: 'Abonniere den Newsletter',
      subheading: 'Ab und zu eine E-Mail über neue Funktionen bei SkillQuest und Tipps zum Aufbau von Fähigkeiten – für dich selbst oder gemeinsam mit deinen Kindern.',
      placeholder: 'du@example.com',
      emailLabel: 'E-Mail-Adresse',
      submit: 'Abonnieren',
      submitting: 'Wird gesendet ...',
      submitted: 'Fast fertig',
      success: 'Schau in deinen Posteingang und bestätige die Anmeldung über den Link in der E-Mail.',
      rateLimited: 'Du hast es schon ein paar Mal versucht. Versuch es in einer Stunde noch einmal.',
      busy: 'Wir können heute keine weiteren Bestätigungs-E-Mails mehr versenden. Versuch es morgen noch einmal.',
      invalidEmail: 'Gib eine gültige E-Mail-Adresse ein.',
      error: 'Es ist ein Fehler aufgetreten. Versuch es noch einmal.',
      privacy: 'Kein Spam. Jeder Newsletter enthält einen Link zum Abmelden.',
      privacyLink: 'Wie wir mit deinen Daten umgehen'
    },
    finalCta: {
      heading: 'Starte mit den Fähigkeiten, die du schon lange üben willst',
      body:
        'Lade SkillQuest im App Store oder bei Google Play herunter.',
      primary: 'Im App Store laden',
      secondary: 'Für Android herunterladen'
    },
    footer: {
      description:
        'SkillQuest hilft Menschen und Familien, aus fokussierter Übungszeit sichtbaren Fortschritt zu machen.',
      product: 'Produkt',
      resources: 'Ressourcen',
      legal: 'Rechtliches',
      download: 'Download',
      features: 'Funktionen',
      pricing: 'Preise',
      support: 'Support',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      deleteAccount: 'Konto löschen',
      changePassword: 'Passwort ändern',
      changelog: 'Neuigkeiten',
      guides: 'Guides'
    },
    download: {
      metaTitle: 'SkillQuest herunterladen | App Store und Google Play',
      metaDescription:
        'Lade SkillQuest im App Store oder bei Google Play herunter.',
      title: 'SkillQuest herunterladen',
      subtitle:
        'SkillQuest ist im App Store und bei Google Play verfügbar.',
      iosTitle: 'iPhone und iPad',
      iosStatus: 'Jetzt im App Store verfügbar',
      iosBody:
        'Lade SkillQuest für iOS herunter und starte mit Fähigkeiten, Timern, XP, Statistiken, Freunden und Familienfunktionen.',
      iosCta: 'App Store öffnen',
      androidTitle: 'Android',
      androidStatus: 'Jetzt bei Google Play verfügbar',
      androidBody:
        'Lade die Android-App herunter und übe mit Timern, XP und Statistiken.',
      androidCta: 'Für Android herunterladen',
      qrIos: 'Bist du am Computer? Scanne den Code mit deinem iPhone oder iPad, um den App Store zu öffnen.',
      qrAndroid: 'Bist du am Computer? Scanne den Code mit deinem Android-Handy, um diese Seite dort zu öffnen.',
      screenshotsHeading: 'Sieh dir die App vor der Installation an',
      screenshotsBody:
        'Diese Screenshots stammen aus der echten SkillQuest-App mit Beispieldaten.',
      finalHeading: 'Wähle deine Plattform',
      finalBody:
        'iOS- und Android-Nutzer können jetzt installieren.'
    },
    pricing: {
      metaTitle: 'SkillQuest Preise | Familie und Premium',
      metaDescription:
        `Familie: Hilf deinem Kind beim Üben, mit Premium für bis zu 6 Mitglieder, für ${PRICES.de.familyMonthly} im Monat. Premium für dich: ${PRICES.de.premiumMonthly} im Monat.`,
      title: 'SkillQuest Preise',
      subtitle:
        'Starte kostenlos und ohne Konto. Wähle Familie, um deinem Kind beim Üben zu helfen, oder Premium für dich selbst.',
      billingNote:
        'Abos werden über den App Store oder Google Play verwaltet. Der Store zeigt den Preis für dein Land.',
      plans: [
        {
          name: 'Familie',
          badge: 'Beste Wahl für Familien',
          price: `${PRICES.de.familyMonthly}/Monat`,
          cadence: `${PRICES.de.familyYearly}/Jahr`,
          description:
            'Für Eltern, die ihrem Kind beim Üben helfen möchten. Für bis zu 6 Mitglieder.',
          note: 'Für zwei Personen ist Familie schon günstiger als zweimal Premium.',
          groups: [
            {
              title: '',
              features: [
                'Premium für jedes Familienmitglied',
                'Starte den Timer auf deinem eigenen Handy, und die Zeit zählt für dein Kind',
                'Sieh dir die vollständigen Statistiken deines Kindes und einen Wochenbericht an',
                'Lege Ziele für dein Kind fest',
                'Sende eine Ermutigung, vereinbare eine Belohnung und erstelle einen Übungsplan',
                'Erhalte eine Nachricht, wenn dein Kind 5 Minuten oder länger geübt hat (nur wenn du sie einschaltest)'
              ]
            }
          ],
          highlighted: true
        },
        {
          name: 'Premium',
          badge: '',
          price: `${PRICES.de.premiumMonthly}/Monat`,
          cadence: `${PRICES.de.premiumYearly}/Jahr`,
          description:
            'Für dich: Schau weiter zurück, setze dir mehr Ziele und speichere deine eigenen Serien.',
          note: '',
          groups: [
            {
              title: '',
              features: [
                'Alles, was kostenlos ist',
                'Statistiken nach Monat und Jahr, im Vergleich zum Zeitraum davor',
                'Einblicke: dein Übungskalender, deine Rekorde und wann du am meisten übst',
                'Ein Wochenziel für jede Fähigkeit, die du übst, und langfristige Ziele, zum Beispiel 100 Stunden Klavier',
                'Eigene Serie: Speichere deine eigenen Runden und Pausen, zum Beispiel 4 × 25 Minuten',
                'Mehr Erinnerungen, mehr eigene Fähigkeiten und zusätzliche Designs'
              ]
            }
          ],
          highlighted: false
        },
        {
          name: 'Kostenlos',
          badge: '',
          price: PRICES.de.free,
          cadence: 'Sofort starten',
          description:
            'Alles, was du zum Üben und für deinen sichtbaren Fortschritt brauchst. Du kannst ohne Konto starten.',
          note: '',
          groups: [
            {
              title: 'Ohne Konto',
              features: [
                'Mehr als 180 Fähigkeiten und sechs Timer-Techniken, darunter Pomodoro und Deep Work',
                'XP und Levels',
                'Deine Statistiken nach Tag und Woche, bis zu 30 Tage zurück',
                'Ein Wochenziel für eine Fähigkeit',
                'Eine Übungserinnerung zu der Zeit, die du wählst',
                'Ein Widget für den Startbildschirm mit deinen Minuten von heute und einer Taste, die deinen Timer öffnet'
              ]
            },
            {
              title: 'Mit einem kostenlosen Konto',
              features: [
                'Dein Fortschritt auf mehreren Geräten',
                'Ein Übungstagebuch: eine Liste deiner Sitzungen der letzten 30 Tage',
                'Aktive Tage: Ein Tag mit 10 Minuten Übungszeit zählt, und deine Gesamtzahl wird nie zurückgesetzt',
                'Eine eigene Fähigkeit mit eigenem Namen und Symbol',
                'Designs und Timer-Stile zum Freischalten',
                'Freunde (bei einem Kind nur mit Erlaubnis eines Elternteils) und Herausforderungen für Erwachsene',
                'Eine Familiengruppe, in der Eltern sehen, wie lange jedes Kind in den letzten 7 Tagen geübt hat'
              ]
            }
          ],
          highlighted: false
        }
      ],
      faq: [
        {
          question: 'Kann ich kostenlos starten?',
          answer:
            'Ja. Timer, Fähigkeiten, XP, Levels und Statistiken nach Tag und Woche (bis zu 30 Tage zurück) sind kostenlos, auch ohne Konto. Mit einem kostenlosen Konto kommen aktive Tage, Freunde (bei einem Kind nur mit Erlaubnis eines Elternteils) und Herausforderungen für Erwachsene dazu.'
        },
        {
          question: 'Wie viel kostet ein Abo?',
          answer:
            `Familie kostet ${PRICES.de.familyMonthly} pro Monat oder ${PRICES.de.familyYearly} pro Jahr. Premium kostet ${PRICES.de.premiumMonthly} pro Monat oder ${PRICES.de.premiumYearly} pro Jahr. Der Store zeigt den Preis für dein Land.`
        },
        {
          question: 'Was ist der Unterschied zwischen Premium und Familie?',
          answer:
            'Premium ist für eine Person. Familie ist für bis zu 6 Mitglieder: Alle bekommen Premium, und Eltern bekommen zusätzliche Funktionen, um ihrem Kind beim Üben zu helfen.'
        },
        {
          question: 'Wie kündige ich?',
          answer:
            'Abos werden vom App Store oder Google Play verwaltet. Du kündigst über das Store-Konto, mit dem das Abo gestartet wurde.'
        }
      ]
    },
    featuresPage: {
      metaTitle: 'SkillQuest-Funktionen | Fokus-Timer, XP, Statistiken, Freunde, Familie',
      metaDescription:
        'Entdecke die Funktionen von SkillQuest: Fähigkeiten, Fokus-Timer, XP, Levels, Statistiken, Freunde, Herausforderungen, Familienfunktionen und Gastmodus.',
      title: 'Funktionen, die Übung in Fortschritt verwandeln',
      subtitle:
        'SkillQuest folgt einem einfachen Ablauf: Fähigkeit wählen, fokussieren, XP sammeln, Fortschritt prüfen und morgen wiederkommen.',
      sections: [
        {
          title: 'Jede Fähigkeit verfolgen',
          body:
            'Nutze SkillQuest für Lernen, Sport, Musik, Lesen, Programmieren, kreative Arbeit oder Gewohnheiten, die du stärken willst.'
        },
        {
          title: 'Fokus-Timer',
          body:
            'Nutze Pomodoro, 52-17, Deep Work, Flowtime, Bis Uhrzeit oder EMOM. Alle sechs sind kostenlos. Mit Premium kannst du außerdem eigene Serien aus Runden und Pausen speichern.'
        },
        {
          title: 'Fortschritt zum Prüfen',
          body:
            'XP, Levels und Diagramme zeigen, was du wirklich geübt hast. Mit einem kostenlosen Konto kommen aktive Tage und deine Sitzungen der letzten 30 Tage dazu. Diagramme nach Tag und Woche sind kostenlos. Monat und Jahr gibt es mit Premium.'
        },
        {
          title: 'Motivation mit Grenzen',
          body:
            'Freunde und Familienfunktionen helfen dir dranzubleiben. Herausforderungen sind für Erwachsene, und ein Kind kann Freunde nur mit Erlaubnis eines Elternteils hinzufügen.'
        },
        {
          title: 'Von Eltern begleitete Übungszeit',
          body:
            'Mit dem Familienabo können Eltern einen Timer für ein Kind starten, vollständige Statistiken sehen, Ziele und Belohnungen vereinbaren und einen Übungsplan erstellen. Jedes Mitglied bekommt Premium.'
        }
      ]
    }
  },
  fr: {
    localeName: localeNames.fr,
    meta: {
      title: 'SkillQuest | Développe tes compétences : minuteurs, XP et famille',
      description:
        'SkillQuest t’aide à développer tes compétences, en solo ou en famille : minuteurs de concentration, XP, statistiques, amis, défis et synchronisation.'
    },
    nav: {
      features: 'Fonctions',
      pricing: 'Prix',
      download: 'Télécharger',
      support: 'Support',
      cta: 'Obtenir l’app'
    },
    hero: {
      eyebrow: 'Disponible sur l’App Store et sur Google Play.',
      title: 'Chaque minute de concentration compte pour une compétence',
      subtitle:
        'Une app de suivi de compétences avec minuteurs de concentration intégrés. Gagne des XP, accumule des jours actifs et vois exactement où passe ton temps de pratique.',
      primaryCta: 'Télécharger sur l’App Store',
      secondaryCta: 'Télécharger pour Android',
      tertiaryCta: 'Comparer les prix',
      trust: ['Démarrage gratuit', 'Sans publicité', 'Synchronisation privée']
    },
    audiences: {
      heading: 'Un suivi de compétences pour progresser en solo ou en famille',
      items: [
        {
          title: 'Pour ton développement personnel',
          body:
            'Suis tes études, ton entraînement, tes créations, tes lectures, ton code, ta musique et toute habitude que tu veux renforcer.'
        },
        {
          title: 'Pour les parents',
          body:
            'Structure le temps de pratique, aide tes enfants avec des minuteurs et rends les progrès visibles, sans ajouter de pression.'
        }
      ]
    },
    familySupport: {
      badge: 'Abonnement familial',
      heading: 'Offre un cadre à tes enfants sans prendre le contrôle de leur progression',
      body:
        'Avec l’abonnement familial, les parents peuvent créer un programme d’entraînement, lancer le minuteur sur leur propre téléphone et voir ce que leur enfant a pratiqué. La famille trouve ainsi un rythme commun : l’enfant sait sur quoi travailler, et les parents soutiennent la routine sans avoir à deviner.',
      items: [
        {
          title: 'Voir ce que ton enfant a pratiqué',
          body:
            'Consulte les statistiques complètes et un rapport hebdomadaire, pour parler d’école, de sport, de musique ou de création à partir d’un effort visible.'
        },
        {
          title: 'Lancer le minuteur sur ton propre téléphone',
          body:
            'Lance une session quand c’est le moment de pratiquer. Le temps compte pour ton enfant, pas pour toi.'
        },
        {
          title: 'Avancer vers un objectif',
          body:
            'Fixe un objectif, conviens d’une récompense, crée un programme d’entraînement et envoie un encouragement quand ça se passe bien.'
        },
        {
          title: 'Premium pour chaque membre',
          body:
            `L’abonnement familial inclut Premium pour 6 membres maximum, y compris toi, à ${PRICES.fr.familyMonthly}/mois ou ${PRICES.fr.familyYearly}/an.`
        }
      ],
      note:
        'Un groupe familial est gratuit et montre aux parents combien de temps chaque enfant a pratiqué au cours des 7 derniers jours. Pour les outils ci-dessus, il faut l’abonnement familial.',
      cta: 'Voir l’abonnement familial',
      imageAlt:
        'Capture d’écran du programme d’entraînement et des récompenses d’un enfant dans SkillQuest'
    },
    product: {
      heading: 'Des progrès réels, pas une simple liste d’habitudes',
      body:
        'SkillQuest relie minuteurs, compétences, XP, jours actifs, statistiques, amis, défis et fonctions famille dans une app mobile qui va à l’essentiel.',
      captions: [
        'Fais progresser tes compétences',
        'Commence par dix minutes',
        'Chaque minute compte',
        'Ton entraînement sur l’écran d’accueil',
        'Découvre ton rythme de pratique',
        'Suis les progrès de ton enfant',
        'Crée un programme avec ton enfant',
        'Choisis un style qui te ressemble'
      ],
      subscriptionLabels: {
        family: 'Abonnement familial',
        premium: 'Avec Premium'
      }
    },
    benefits: {
      heading: 'Ce qui fait revenir les utilisateurs',
      items: [
        {
          title: 'Minuteurs par compétence',
          body:
            'Lance une session pour la compétence que tu travailles et relie l’effort à des progrès concrets.'
        },
        {
          title: 'XP, niveaux et jours actifs',
          body:
            'Chaque minute complète de pratique te rapporte 1 XP et te rapproche du niveau suivant. Avec un compte gratuit, tu accumules aussi des jours actifs.'
        },
        {
          title: 'Statistiques par compétence',
          body:
            'Vois gratuitement ton temps par jour et par semaine. Les statistiques par mois et par année sont incluses dans Premium.'
        },
        {
          title: 'Motivation sociale et familiale',
          body:
            'Ajoute des amis ou pratique en famille. Les adultes peuvent aussi se lancer des défis entre eux.'
        },
        {
          title: 'Thèmes et personnalisation',
          body:
            'Adapte l’expérience tout en gardant un parcours simple, facile à répéter.'
        },
        {
          title: 'Mode invité',
          body:
            'Essaie l’app tout de suite, avant de créer un compte ou de synchroniser tes progrès.'
        }
      ]
    },
    pricingPreview: {
      heading: 'Des abonnements simples',
      body:
        `L’abonnement familial inclut des outils pour les parents et Premium pour 6 membres maximum, à ${PRICES.fr.familyMonthly}/mois ou ${PRICES.fr.familyYearly}/an. Premium ajoute des statistiques complètes, des analyses, plus d’objectifs et des thèmes supplémentaires, à ${PRICES.fr.premiumMonthly}/mois ou ${PRICES.fr.premiumYearly}/an.`,
      cta: 'Voir les formules'
    },
    trust: {
      heading: 'La confiance avant la croissance',
      items: [
        'Retrouve les changements de l’app sur la page « Nouveautés ».',
        'Disponible sur l’App Store et sur Google Play.',
        'Le support est disponible via hello@skill-quest.app.',
        'Les pages de confidentialité et de suppression de compte sont accessibles dans chaque langue.'
      ]
    },
    lead: {
      badge: 'Newsletter',
      heading: 'Abonne-toi à la newsletter',
      subheading: 'De temps en temps, tu recevras un e-mail sur les nouvelles fonctionnalités de SkillQuest et des conseils pour développer tes compétences, que ce soit pour toi ou avec tes enfants.',
      placeholder: 'toi@example.com',
      emailLabel: 'Adresse e-mail',
      submit: "S'abonner",
      submitting: 'Envoi en cours...',
      submitted: "C'est presque fini",
      success: "Vérifie ta boîte de réception et confirme en cliquant sur le lien contenu dans l'e-mail.",
      rateLimited: 'Tu as déjà essayé plusieurs fois. Réessaie dans une heure.',
      busy: "Nous ne pouvons plus envoyer d'e-mails de confirmation aujourd'hui. Réessaie demain.",
      invalidEmail: 'Entre une adresse e-mail valide.',
      error: "Une erreur s'est produite. Réessaie.",
      privacy: 'Pas de spam. Chaque newsletter comporte un lien pour se désabonner.',
      privacyLink: 'Comment nous traitons tes données'
    },
    finalCta: {
      heading: 'Commence par les compétences que tu veux vraiment pratiquer',
      body:
        'Télécharge SkillQuest sur l’App Store ou sur Google Play.',
      primary: 'Télécharger sur l’App Store',
      secondary: 'Télécharger pour Android'
    },
    footer: {
      description:
        'SkillQuest aide les personnes et les familles à transformer des séances de concentration en progrès visibles.',
      product: 'Produit',
      resources: 'Ressources',
      legal: 'Légal',
      download: 'Télécharger',
      features: 'Fonctions',
      pricing: 'Prix',
      support: 'Support',
      privacy: 'Confidentialité',
      terms: 'Conditions d\'utilisation',
      deleteAccount: 'Suppression de compte',
      changePassword: 'Changer le mot de passe',
      changelog: 'Nouveautés',
      guides: 'Guides'
    },
    download: {
      metaTitle: 'Télécharger SkillQuest | App Store et Google Play',
      metaDescription:
        'Télécharge SkillQuest sur l’App Store ou sur Google Play.',
      title: 'Télécharger SkillQuest',
      subtitle:
        'SkillQuest est disponible sur l’App Store et sur Google Play.',
      iosTitle: 'iPhone et iPad',
      iosStatus: 'Disponible dès maintenant sur l’App Store',
      iosBody:
        'Télécharge la version iOS et commence avec les compétences, les minuteurs, les XP, les statistiques, les amis et les fonctions famille.',
      iosCta: 'Ouvrir l’App Store',
      androidTitle: 'Android',
      androidStatus: 'Disponible dès maintenant sur Google Play',
      androidBody:
        'Télécharge l’app Android et entraîne-toi avec des minuteurs, des XP et des statistiques.',
      androidCta: 'Télécharger pour Android',
      qrIos: 'Tu es sur un ordinateur ? Scanne le code avec ton iPhone ou ton iPad pour ouvrir l’App Store.',
      qrAndroid: 'Tu es sur un ordinateur ? Scanne le code avec ton téléphone Android pour y ouvrir cette page.',
      screenshotsHeading: 'Découvrir l’app avant de l’installer',
      screenshotsBody:
        'Ces captures proviennent de la vraie app SkillQuest avec des données de démonstration.',
      finalHeading: 'Choisis ta plateforme',
      finalBody:
        'Les utilisateurs iOS et Android peuvent l’installer dès maintenant.'
    },
    pricing: {
      metaTitle: 'Prix SkillQuest | Famille et Premium',
      metaDescription:
        `Famille : aide ton enfant à pratiquer, avec Premium pour 6 membres au maximum, à ${PRICES.fr.familyMonthly} par mois. Premium pour toi : ${PRICES.fr.premiumMonthly} par mois.`,
      title: 'Prix SkillQuest',
      subtitle:
        'Commence gratuitement, sans compte. Choisis Famille pour aider ton enfant à pratiquer, ou Premium pour toi.',
      billingNote:
        'Les abonnements sont gérés via l’App Store ou Google Play. La boutique affiche le prix pour ton pays.',
      plans: [
        {
          name: 'Famille',
          badge: 'Meilleur choix pour les familles',
          price: `${PRICES.fr.familyMonthly}/mois`,
          cadence: `${PRICES.fr.familyYearly}/an`,
          description:
            'Pour les parents qui veulent aider leur enfant à pratiquer. Jusqu’à 6 membres.',
          note: 'Pour deux personnes, Famille coûte déjà moins cher que deux abonnements Premium.',
          groups: [
            {
              title: '',
              features: [
                'Premium pour chaque membre de la famille',
                'Lance le minuteur sur ton propre téléphone, et le temps compte pour ton enfant',
                'Consulte les statistiques complètes de ton enfant et un rapport hebdomadaire',
                'Fixe des objectifs pour ton enfant',
                'Envoie un encouragement, conviens d’une récompense et crée un programme d’entraînement',
                'Reçois un message quand ton enfant a pratiqué 5 minutes ou plus, si tu actives cette option'
              ]
            }
          ],
          highlighted: true
        },
        {
          name: 'Premium',
          badge: '',
          price: `${PRICES.fr.premiumMonthly}/mois`,
          cadence: `${PRICES.fr.premiumYearly}/an`,
          description:
            'Pour toi : remonte plus loin, fixe-toi plus d’objectifs et enregistre tes propres séries.',
          note: '',
          groups: [
            {
              title: '',
              features: [
                'Tout ce qui est gratuit',
                'Des statistiques par mois et par année, comparées à la période précédente',
                'Des analyses : ton calendrier de pratique, tes records et les moments où tu pratiques le plus',
                'Un objectif hebdomadaire pour chaque compétence que tu pratiques, et des objectifs à long terme, comme 100 heures de piano',
                'Série personnalisée : enregistre tes propres tours et pauses, comme 4 × 25 minutes',
                'Plus de rappels, plus de compétences personnelles et des thèmes supplémentaires'
              ]
            }
          ],
          highlighted: false
        },
        {
          name: 'Gratuit',
          badge: '',
          price: PRICES.fr.free,
          cadence: 'Commencer maintenant',
          description:
            'Tout ce qu’il te faut pour pratiquer et voir tes progrès. Tu peux commencer sans compte.',
          note: '',
          groups: [
            {
              title: 'Sans compte',
              features: [
                'Plus de 180 compétences et six techniques de minuteur, dont Pomodoro et Deep Work',
                'XP et niveaux',
                'Tes statistiques par jour et par semaine, jusqu’à 30 jours en arrière',
                'Un objectif hebdomadaire pour une compétence',
                'Un rappel pour pratiquer, à l’heure que tu choisis',
                'Un widget pour ton écran d’accueil, avec tes minutes du jour et un bouton qui ouvre ton minuteur'
              ]
            },
            {
              title: 'Avec un compte gratuit',
              features: [
                'Ta progression sur plusieurs appareils',
                'Un journal de pratique : la liste de tes sessions des 30 derniers jours',
                'Jours actifs : un jour compte dès 10 minutes de pratique, et ton total n’est jamais remis à zéro',
                'Une compétence personnelle, avec son propre nom et sa propre icône',
                'Des thèmes et des styles de minuteur à débloquer',
                'Des amis (pour un enfant, seulement avec l’autorisation d’un parent) et des défis pour les adultes',
                'Un groupe familial où les parents peuvent voir combien de temps chaque enfant a pratiqué au cours des 7 derniers jours'
              ]
            }
          ],
          highlighted: false
        }
      ],
      faq: [
        {
          question: 'Puis-je commencer gratuitement ?',
          answer:
            'Oui. Les minuteurs, les compétences, les XP, les niveaux et les statistiques par jour et par semaine (jusqu’à 30 jours en arrière) sont gratuits, même sans compte. Avec un compte gratuit, tu as aussi les jours actifs, les amis (pour un enfant, seulement avec l’autorisation d’un parent) et les défis pour les adultes.'
        },
        {
          question: 'Combien coûte un abonnement ?',
          answer:
            `Famille coûte ${PRICES.fr.familyMonthly} par mois ou ${PRICES.fr.familyYearly} par an. Premium coûte ${PRICES.fr.premiumMonthly} par mois ou ${PRICES.fr.premiumYearly} par an. La boutique affiche le prix pour ton pays.`
        },
        {
          question: 'Quelle est la différence entre Premium et Famille ?',
          answer:
            'Premium est pour une personne. Famille est pour 6 membres au maximum : tout le monde a Premium, et les parents ont des outils en plus pour aider leur enfant à pratiquer.'
        },
        {
          question: 'Comment annuler ?',
          answer:
            'Les abonnements sont gérés par l’App Store ou Google Play. Tu peux annuler ton abonnement depuis le compte App Store ou Google Play avec lequel tu t’es abonné.'
        }
      ]
    },
    featuresPage: {
      metaTitle: 'Fonctions SkillQuest | Minuteurs, XP, stats, amis, famille',
      metaDescription:
        'Les fonctions de SkillQuest : suivi des compétences, minuteurs, XP, niveaux, statistiques, amis, défis, famille, mode invité et synchronisation privée.',
      title: 'Des fonctions qui transforment la pratique en progrès',
      subtitle:
        'SkillQuest repose sur la boucle essentielle : choisir une compétence, se concentrer, gagner de l’XP, revoir ses progrès et revenir demain.',
      sections: [
        {
          title: 'Suivre toute compétence',
          body:
            'Utilise SkillQuest pour tes études, le sport, la musique, la lecture, le code, la création ou toute habitude que tu veux renforcer.'
        },
        {
          title: 'Minuteurs de concentration',
          body:
            'Utilise Pomodoro, 52-17, Deep Work, Flowtime, Jusqu’à l’heure ou EMOM. Ces six techniques sont gratuites. Avec Premium, tu peux aussi enregistrer des séries personnalisées, avec tes propres tours et pauses.'
        },
        {
          title: 'Des progrès vérifiables',
          body:
            'Les XP, les niveaux et les graphiques montrent ce que tu as réellement pratiqué. Un compte gratuit y ajoute les jours actifs et tes sessions des 30 derniers jours. Les graphiques par jour et par semaine sont gratuits. Ceux par mois et par année sont inclus dans Premium.'
        },
        {
          title: 'Motivation avec limites',
          body:
            'Tes amis et les outils de l’abonnement familial t’aident à persévérer. Les défis sont réservés aux adultes, et un enfant ne peut avoir des amis dans l’app qu’avec l’autorisation d’un parent.'
        },
        {
          title: 'Pratique guidée par les parents',
          body:
            'Avec l’abonnement familial, les parents peuvent lancer un minuteur pour un enfant, voir ses statistiques complètes, convenir d’objectifs et de récompenses, et créer un programme d’entraînement. Chaque membre profite de Premium.'
        }
      ]
    }
  },
  es: {
    localeName: localeNames.es,
    meta: {
      title: 'SkillQuest | Desarrolla habilidades con temporizadores, XP y familia',
      description:
        'SkillQuest ayuda a personas y familias a desarrollar habilidades con temporizadores de concentración, XP, estadísticas, amigos, retos y sincronización privada.'
    },
    nav: {
      features: 'Funciones',
      pricing: 'Precios',
      download: 'Descargar',
      support: 'Soporte',
      cta: 'Obtener la app'
    },
    hero: {
      eyebrow: 'Disponible en App Store y en Google Play.',
      title: 'Cada minuto de concentración cuenta para una habilidad',
      subtitle:
        'Un skill tracker con temporizadores de concentración integrados. Gana XP, suma días activos y ve exactamente adónde va tu tiempo de práctica.',
      primaryCta: 'Descargar en App Store',
      secondaryCta: 'Descárgala para Android',
      tertiaryCta: 'Comparar precios',
      trust: ['Inicio gratis', 'Sin anuncios', 'Sincronización privada']
    },
    audiences: {
      heading: 'Un tracker de habilidades para crecimiento personal y práctica familiar guiada',
      items: [
        {
          title: 'Para crecimiento personal',
          body:
            'Registra estudio, entrenamiento, trabajo creativo, lectura, programación, música y cualquier hábito que quieras fortalecer.'
        },
        {
          title: 'Para padres',
          body:
            'Da estructura al tiempo de práctica, ayuda a los niños con temporizadores y muestra el progreso sin añadir presión.'
        }
      ]
    },
    familySupport: {
      badge: 'Suscripción familiar',
      heading: 'Da estructura a los niños sin controlar su progreso',
      body:
        'Con la suscripción familiar, los padres pueden crear un plan de práctica, iniciar el temporizador desde su propio móvil y ver qué ha practicado su hijo o hija. Así la familia tiene un ritmo compartido: el niño sabe en qué trabajar y los padres pueden apoyar la rutina sin adivinar.',
      items: [
        {
          title: 'Ver qué ha practicado tu hijo o hija',
          body:
            'Consulta todas las estadísticas y un informe semanal para hablar sobre escuela, deporte, música o trabajo creativo desde el esfuerzo visible.'
        },
        {
          title: 'Iniciar el temporizador desde tu propio móvil',
          body:
            'Empieza una sesión cuando sea hora de practicar. El tiempo cuenta para tu hijo o hija, no para ti.'
        },
        {
          title: 'Trabajar hacia un objetivo',
          body:
            'Fija un objetivo, acuerda una recompensa, crea un plan de práctica y envía un mensaje de ánimo cuando vaya bien.'
        },
        {
          title: 'Premium para cada miembro',
          body:
            `Familia incluye Premium para un máximo de 6 miembros, contándote a ti, por ${PRICES.es.familyMonthly}/mes o ${PRICES.es.familyYearly}/año.`
        }
      ],
      note:
        'El grupo familiar es gratis y muestra a los padres cuánto tiempo ha practicado cada hijo o hija en los últimos 7 días. Las funciones de arriba requieren la suscripción familiar.',
      cta: 'Ver Familia',
      imageAlt:
        'Captura de pantalla del plan de práctica y las recompensas de un niño en SkillQuest'
    },
    product: {
      heading: 'Progreso real, no otra lista vaga de hábitos',
      body:
        'SkillQuest conecta temporizadores, habilidades, XP, días activos, estadísticas, amigos, retos y funciones familiares en una app móvil enfocada.',
      captions: [
        'Mira cómo crecen tus habilidades',
        'Empieza con diez minutos',
        'Cada minuto cuenta',
        'Tu práctica en la pantalla de inicio',
        'Descubre tu ritmo de práctica',
        'Sigue el progreso de tu hijo o hija',
        'Crea un plan de práctica en familia',
        'Elige un estilo que vaya contigo'
      ],
      subscriptionLabels: {
        family: 'Suscripción familiar',
        premium: 'Con Premium'
      }
    },
    benefits: {
      heading: 'Por qué los usuarios vuelven',
      items: [
        {
          title: 'Temporizadores por habilidad',
          body:
            'Inicia una sesión para la habilidad que trabajas y conecta el esfuerzo con progreso real.'
        },
        {
          title: 'XP, niveles y días activos',
          body:
            'Ganas 1 XP por cada minuto completo de práctica y subes de nivel. Con una cuenta gratuita, también sumas días activos.'
        },
        {
          title: 'Estadísticas por habilidad',
          body:
            'Consulta gratis tu tiempo por día y semana. Con Premium, también por mes y año.'
        },
        {
          title: 'Motivación social y familiar',
          body:
            'Añade amigos o practica en familia. Los adultos también pueden retarse entre sí.'
        },
        {
          title: 'Temas y personalización',
          body:
            'Personaliza la experiencia manteniendo un flujo simple y repetible.'
        },
        {
          title: 'Modo invitado',
          body:
            'Prueba la app al instante antes de crear una cuenta o sincronizar tu progreso.'
        }
      ]
    },
    pricingPreview: {
      heading: 'Suscripciones simples',
      body:
        `Familia añade herramientas para padres y Premium para un máximo de 6 miembros, por ${PRICES.es.familyMonthly}/mes o ${PRICES.es.familyYearly}/año. Premium añade estadísticas completas, análisis, más objetivos y temas adicionales, por ${PRICES.es.premiumMonthly}/mes o ${PRICES.es.premiumYearly}/año.`,
      cta: 'Ver planes'
    },
    trust: {
      heading: 'Confianza antes de crecer',
      items: [
        'Consulta los cambios de la app en la página «Novedades».',
        'Disponible en App Store y en Google Play.',
        'Soporte disponible en hello@skill-quest.app.',
        'Privacidad y eliminación de cuenta están enlazadas en cada idioma.'
      ]
    },
    lead: {
      badge: 'Boletín informativo',
      heading: 'Suscríbete al boletín',
      subheading: 'De vez en cuando te mandaremos un correo sobre las novedades de SkillQuest y consejos para desarrollar habilidades, ya sea para ti o con tus hijos.',
      placeholder: 'tu@example.com',
      emailLabel: 'Correo electrónico',
      submit: 'Suscribirse',
      submitting: 'Enviando...',
      submitted: 'Ya casi está',
      success: 'Echa un vistazo a tu bandeja de entrada y confirma tu suscripción con el enlace del correo.',
      rateLimited: 'Ya lo has intentado unas cuantas veces. Vuelve a intentarlo dentro de una hora.',
      busy: 'Hoy no podemos enviar más correos de confirmación. Inténtalo de nuevo mañana.',
      invalidEmail: 'Introduce una dirección de correo electrónico válida.',
      error: 'Ha habido un error. Inténtalo de nuevo.',
      privacy: 'Sin spam. Cada boletín incluye un enlace para darte de baja.',
      privacyLink: 'Cómo tratamos tus datos'
    },
    finalCta: {
      heading: 'Empieza con las habilidades que siempre quieres practicar',
      body:
        'Descarga SkillQuest en App Store o en Google Play.',
      primary: 'Descargar en App Store',
      secondary: 'Descárgala para Android'
    },
    footer: {
      description:
        'SkillQuest ayuda a personas y familias a convertir práctica enfocada en crecimiento visible.',
      product: 'Producto',
      resources: 'Recursos',
      legal: 'Legal',
      download: 'Descargar',
      features: 'Funciones',
      pricing: 'Precios',
      support: 'Soporte',
      privacy: 'Privacidad',
      terms: 'Condiciones de servicio',
      deleteAccount: 'Eliminar cuenta',
      changePassword: 'Cambiar contraseña',
      changelog: 'Novedades',
      guides: 'Guías'
    },
    download: {
      metaTitle: 'Descargar SkillQuest | App Store y Google Play',
      metaDescription:
        'Descarga SkillQuest en App Store o en Google Play.',
      title: 'Descargar SkillQuest',
      subtitle:
        'SkillQuest está disponible en App Store y en Google Play.',
      iosTitle: 'iPhone y iPad',
      iosStatus: 'Disponible ahora en App Store',
      iosBody:
        'Descarga la versión para iOS y empieza con habilidades, temporizadores, XP, estadísticas, amigos y funciones familiares.',
      iosCta: 'Abrir App Store',
      androidTitle: 'Android',
      androidStatus: 'Disponible ahora en Google Play',
      androidBody:
        'Descarga la app para Android y practica con temporizadores, XP y estadísticas.',
      androidCta: 'Descárgala para Android',
      qrIos: '¿Estás en el ordenador? Escanea el código con tu iPhone o iPad para abrir la App Store.',
      qrAndroid: '¿Estás en el ordenador? Escanea el código con tu móvil Android para abrir esta página allí.',
      screenshotsHeading: 'Mira la app antes de instalar',
      screenshotsBody:
        'Estas capturas son de la app SkillQuest real, con datos de ejemplo.',
      finalHeading: 'Elige tu plataforma',
      finalBody:
        'Los usuarios de iOS y Android pueden instalar ahora.'
    },
    pricing: {
      metaTitle: 'Precios de SkillQuest | Familia y Premium',
      metaDescription:
        `Familia: ayuda a tu hijo o hija a practicar, con Premium para hasta 6 miembros, por ${PRICES.es.familyMonthly} al mes. Premium para ti: ${PRICES.es.premiumMonthly} al mes.`,
      title: 'Precios de SkillQuest',
      subtitle:
        'Empieza gratis y sin cuenta. Elige Familia para ayudar a tu hijo o hija a practicar, o Premium para ti.',
      billingNote:
        'Las suscripciones se gestionan mediante App Store o Google Play. La tienda muestra el precio para tu país.',
      plans: [
        {
          name: 'Familia',
          badge: 'La mejor opción para familias',
          price: `${PRICES.es.familyMonthly}/mes`,
          cadence: `${PRICES.es.familyYearly}/año`,
          description:
            'Para madres y padres que quieren ayudar a sus hijos a practicar. Para un máximo de 6 miembros.',
          note: 'Para dos personas, Familia ya cuesta menos que dos suscripciones Premium.',
          groups: [
            {
              title: '',
              features: [
                'Premium para cada miembro de la familia',
                'Inicia el temporizador desde tu propio móvil y el tiempo cuenta para tu hijo o hija',
                'Consulta todas las estadísticas de tu hijo o hija y un informe semanal',
                'Fija objetivos para tu hijo o hija',
                'Envía un mensaje de ánimo, acuerda una recompensa y crea un plan de práctica',
                'Recibe un mensaje cuando tu hijo o hija haya practicado 5 minutos o más, si activas esta opción'
              ]
            }
          ],
          highlighted: true
        },
        {
          name: 'Premium',
          badge: '',
          price: `${PRICES.es.premiumMonthly}/mes`,
          cadence: `${PRICES.es.premiumYearly}/año`,
          description:
            'Para ti: mira más atrás, ponte más objetivos y guarda tus propias series.',
          note: '',
          groups: [
            {
              title: '',
              features: [
                'Todo lo incluido en Gratis',
                'Estadísticas por mes y año, comparadas con el periodo anterior',
                'Análisis: tu calendario de práctica, tus récords y cuándo practicas más',
                'Un objetivo semanal para cada habilidad que practicas y objetivos a largo plazo, como 100 horas de piano',
                'Serie personalizada: guarda tus propias rondas y descansos, como 4 × 25 minutos',
                'Más recordatorios, más habilidades propias y temas adicionales'
              ]
            }
          ],
          highlighted: false
        },
        {
          name: 'Gratis',
          badge: '',
          price: PRICES.es.free,
          cadence: 'Empieza al instante',
          description:
            'Todo lo que necesitas para practicar y ver tu progreso. Puedes empezar sin cuenta.',
          note: '',
          groups: [
            {
              title: 'Sin cuenta',
              features: [
                'Más de 180 habilidades y seis técnicas de temporizador, entre ellas Pomodoro y Deep Work',
                'XP y niveles',
                'Tus estadísticas por día y semana, hasta 30 días atrás',
                'Un objetivo semanal para una habilidad',
                'Un recordatorio de práctica a la hora que elijas',
                'Un widget en la pantalla de inicio con tus minutos de hoy y un botón que abre el temporizador'
              ]
            },
            {
              title: 'Con una cuenta gratuita',
              features: [
                'Tu progreso en más de un dispositivo',
                'Un registro de práctica: la lista de tus sesiones de los últimos 30 días',
                'Días activos: un día cuenta si practicas 10 minutos, y tu total nunca se reinicia',
                'Una habilidad propia, con su nombre y su icono',
                'Temas y estilos de temporizador para desbloquear',
                'Amigos (los niños, solo con permiso de su madre o padre) y retos para adultos',
                'Un grupo familiar donde madres y padres pueden ver cuánto tiempo ha practicado cada hijo o hija en los últimos 7 días'
              ]
            }
          ],
          highlighted: false
        }
      ],
      faq: [
        {
          question: '¿Puedo empezar sin pagar?',
          answer:
            'Sí. Los temporizadores, las habilidades, los XP, los niveles y las estadísticas por día y semana (hasta 30 días atrás) son gratis, incluso sin cuenta. Con una cuenta gratuita también tienes días activos, amigos (los niños, solo con permiso de su madre o padre) y retos para adultos.'
        },
        {
          question: '¿Cuánto cuesta una suscripción?',
          answer:
            `Familia cuesta ${PRICES.es.familyMonthly} al mes o ${PRICES.es.familyYearly} al año. Premium cuesta ${PRICES.es.premiumMonthly} al mes o ${PRICES.es.premiumYearly} al año. La tienda muestra el precio para tu país.`
        },
        {
          question: '¿Cuál es la diferencia entre Premium y Familia?',
          answer:
            'Premium es para una persona. Familia es para un máximo de 6 miembros: todos tienen Premium, y las madres y los padres tienen herramientas adicionales para ayudar a sus hijos a practicar.'
        },
        {
          question: '¿Cómo cancelo?',
          answer:
            'Las suscripciones las gestionan App Store o Google Play. Puedes cancelar desde la cuenta de la tienda que inició la suscripción.'
        }
      ]
    },
    featuresPage: {
      metaTitle: 'Funciones de SkillQuest | Temporizadores, XP, stats, amigos, familia',
      metaDescription:
        'Descubre las funciones de SkillQuest: seguimiento de habilidades, temporizadores, XP, niveles, estadísticas, amigos, retos, familia y modo invitado.',
      title: 'Funciones que convierten práctica en progreso',
      subtitle:
        'SkillQuest sigue un ciclo sencillo: elige una habilidad, concéntrate, gana XP, revisa tu progreso y vuelve mañana.',
      sections: [
        {
          title: 'Registra cualquier habilidad',
          body:
            'Usa SkillQuest para estudiar, hacer deporte, practicar música, leer, programar, crear o fortalecer hábitos.'
        },
        {
          title: 'Temporizadores de concentración',
          body:
            'Usa Pomodoro, 52-17, Deep Work, Flowtime, Hasta la hora o EMOM. Las seis técnicas son gratis. Con Premium también puedes guardar una serie personalizada, con tus propias rondas y descansos.'
        },
        {
          title: 'Progreso que puedes revisar',
          body:
            'Los XP, los niveles y los gráficos muestran lo que has practicado de verdad. Con una cuenta gratuita, también ves tus días activos y tus sesiones de los últimos 30 días. Los gráficos por día y semana son gratis. Los gráficos por mes y año vienen con Premium.'
        },
        {
          title: 'Motivación con límites',
          body:
            'Los amigos y las herramientas de Familia te ayudan a seguir practicando. Los retos son para adultos, y los niños solo pueden añadir amigos con permiso de su madre o padre.'
        },
        {
          title: 'Práctica guiada por padres',
          body:
            'Con Familia, los padres pueden iniciar un temporizador para un hijo o hija, ver todas sus estadísticas, acordar objetivos y recompensas, y crear un plan de práctica. Cada miembro tiene Premium.'
        }
      ]
    }
  },
  it: {
    localeName: localeNames.it,
    meta: {
      title: 'SkillQuest | Sviluppa le tue abilità con timer, XP e funzioni famiglia',
      description:
        'SkillQuest aiuta persone e famiglie a sviluppare le proprie abilità con timer di concentrazione, XP, statistiche, amici e sfide, e rispetta la privacy.'
    },
    nav: {
      features: 'Funzioni',
      pricing: 'Prezzi',
      download: 'Scarica',
      support: 'Supporto',
      cta: 'Ottieni l’app'
    },
    hero: {
      eyebrow: 'Disponibile su App Store e su Google Play.',
      title: 'Ogni minuto di concentrazione conta per un’abilità',
      subtitle:
        'Un’app per tracciare le tue abilità, con timer di concentrazione integrati. Guadagna XP, accumula giorni attivi e vedi esattamente dove va il tuo tempo di pratica.',
      primaryCta: 'Scarica da App Store',
      secondaryCta: 'Scarica per Android',
      tertiaryCta: 'Confronta i prezzi',
      trust: ['Inizia gratis', 'Niente pubblicità', 'Sincronizzazione rispettosa della privacy']
    },
    audiences: {
      heading: 'Un tracker di abilità per la crescita personale e la pratica guidata in famiglia',
      items: [
        {
          title: 'Per la crescita personale',
          body:
            'Traccia studio, allenamento, lavoro creativo, lettura, programmazione, musica e ogni abitudine che vuoi rafforzare.'
        },
        {
          title: 'Per i genitori',
          body:
            'Dai struttura al tempo di pratica, aiuta i figli con i timer e rendi i progressi visibili senza aggiungere pressione.'
        }
      ]
    },
    familySupport: {
      badge: 'Abbonamento Famiglia',
      heading: 'Dai struttura alla routine dei tuoi figli senza prendere il controllo dei loro progressi',
      body:
        'Con l’abbonamento Famiglia, i genitori possono creare un programma di pratica, avviare il timer sul proprio telefono e vedere su cosa si è esercitato il figlio. Così la famiglia ha un ritmo condiviso: il figlio sa su cosa lavorare e i genitori possono sostenere la routine senza dover tirare a indovinare.',
      items: [
        {
          title: 'Vedi su cosa si è esercitato tuo figlio',
          body:
            'Guarda le statistiche complete e un rapporto settimanale, così le conversazioni su scuola, sport, musica o creatività partono da uno sforzo visibile.'
        },
        {
          title: 'Avvia il timer sul tuo telefono',
          body:
            'Inizia una sessione quando è il momento di esercitarsi. Il tempo conta per tuo figlio, non per te.'
        },
        {
          title: 'Lavora verso un obiettivo',
          body:
            'Fissa un obiettivo, concorda una ricompensa, crea un programma di pratica e invia un incoraggiamento quando le cose vanno bene.'
        },
        {
          title: 'Premium per ogni membro',
          body:
            `Il piano Famiglia include Premium per te e per gli altri membri, fino a 6 in tutto, e costa ${PRICES.it.familyMonthly}/mese o ${PRICES.it.familyYearly}/anno.`
        }
      ],
      note:
        'Il gruppo famiglia è gratis e mostra ai genitori per quanto tempo ogni figlio si è esercitato negli ultimi 7 giorni. Per le funzioni qui sopra serve l’abbonamento Famiglia.',
      cta: 'Vedi il piano Famiglia',
      imageAlt:
        'Screenshot del programma di esercitazione e dei premi di un bambino in SkillQuest'
    },
    product: {
      heading: 'Progressi reali, non un’altra lista vaga di abitudini',
      body:
        'SkillQuest collega timer, abilità, XP, giorni attivi, statistiche, amici, sfide e funzioni famiglia in un’unica app mobile, semplice e mirata.',
      captions: [
        'Guarda crescere le tue abilità',
        'Inizia con dieci minuti',
        'Ogni minuto conta',
        'Il tuo tempo di pratica sulla Home',
        'Scopri il tuo ritmo di pratica',
        'Segui i progressi di tuo figlio',
        'Crea un programma con tuo figlio',
        'Scegli uno stile adatto a te'
      ],
      subscriptionLabels: {
        family: 'Abbonamento Famiglia',
        premium: 'Con Premium'
      }
    },
    benefits: {
      heading: 'Perché gli utenti continuano a usare SkillQuest',
      items: [
        {
          title: 'Timer per abilità',
          body:
            'Avvia una sessione per l’abilità su cui lavori e collega l’impegno a progressi reali.'
        },
        {
          title: 'XP, livelli e giorni attivi',
          body:
            'XP e livelli crescono con ogni minuto intero di pratica. Per i giorni attivi serve un account gratuito.'
        },
        {
          title: 'Statistiche per abilità',
          body:
            'Vedi gratis il tuo tempo per giorno e settimana. Mese e anno sono inclusi in Premium.'
        },
        {
          title: 'Motivazione sociale e familiare',
          body:
            'Aggiungi amici o esercitati in famiglia. Gli adulti possono anche sfidarsi tra loro.'
        },
        {
          title: 'Temi e personalizzazione',
          body:
            'Personalizza l’esperienza senza complicare il percorso principale, che resta semplice e ripetibile.'
        },
        {
          title: 'Modalità ospite',
          body:
            'Prova subito l’app prima di creare un account o sincronizzare i progressi.'
        }
      ]
    },
    pricingPreview: {
      heading: 'Abbonamenti semplici',
      body:
        `Il piano Famiglia aggiunge strumenti per i genitori e Premium per un massimo di 6 membri, a ${PRICES.it.familyMonthly}/mese o ${PRICES.it.familyYearly}/anno. Premium aggiunge statistiche complete, analisi, più obiettivi e temi extra, a ${PRICES.it.premiumMonthly}/mese o ${PRICES.it.premiumYearly}/anno.`,
      cta: 'Vedi i piani'
    },
    trust: {
      heading: 'Fiducia prima della crescita',
      items: [
        'Leggi gli aggiornamenti dell’app nella pagina «Novità».',
        'Disponibile su App Store e su Google Play.',
        'Per il supporto scrivi a hello@skill-quest.app.',
        'Le pagine su privacy ed eliminazione dell’account sono disponibili in ogni lingua.'
      ]
    },
    lead: {
      badge: 'Newsletter',
      heading: 'Iscriviti alla newsletter',
      subheading: "Di tanto in tanto un'email con le novità di SkillQuest e consigli per sviluppare le tue abilità, per conto tuo o insieme ai tuoi figli.",
      placeholder: 'tu@example.com',
      emailLabel: 'Indirizzo email',
      submit: 'Iscriviti',
      submitting: 'Invio in corso...',
      submitted: 'Ci siamo quasi',
      success: "Controlla la tua casella di posta e conferma con il link nell'email.",
      rateLimited: "Ci hai già provato un paio di volte. Riprova tra un'ora.",
      busy: 'Oggi non possiamo più inviare email di conferma. Riprova domani.',
      invalidEmail: 'Inserisci un indirizzo email valido.',
      error: 'Si è verificato un errore. Riprova.',
      privacy: 'Niente spam. Ogni newsletter ha un link per annullare l’iscrizione.',
      privacyLink: 'Come trattiamo i tuoi dati'
    },
    finalCta: {
      heading: 'Inizia dalle abilità che vuoi davvero praticare',
      body:
        'Scarica SkillQuest su App Store o su Google Play.',
      primary: 'Scarica da App Store',
      secondary: 'Scarica per Android'
    },
    footer: {
      description:
        'SkillQuest aiuta persone e famiglie a trasformare la pratica mirata in crescita visibile.',
      product: 'Prodotto',
      resources: 'Risorse',
      legal: 'Note legali',
      download: 'Scarica',
      features: 'Funzioni',
      pricing: 'Prezzi',
      support: 'Supporto',
      privacy: 'Privacy',
      terms: 'Termini di servizio',
      deleteAccount: 'Eliminazione account',
      changePassword: 'Cambia password',
      changelog: 'Novità',
      guides: 'Guide'
    },
    download: {
      metaTitle: 'Scarica SkillQuest | App Store e Google Play',
      metaDescription:
        'Scarica SkillQuest su App Store o su Google Play.',
      title: 'Scarica SkillQuest',
      subtitle:
        'SkillQuest è disponibile su App Store e su Google Play.',
      iosTitle: 'iPhone e iPad',
      iosStatus: 'Disponibile ora su App Store',
      iosBody:
        'Scarica l’app per iOS e inizia con abilità, timer, XP, statistiche, amici e funzioni famiglia.',
      iosCta: 'Apri App Store',
      androidTitle: 'Android',
      androidStatus: 'Disponibile ora su Google Play',
      androidBody:
        'Scarica l’app Android ed esercitati con timer, XP e statistiche.',
      androidCta: 'Scarica per Android',
      qrIos: 'Sei al computer? Scansiona il codice con il tuo iPhone o iPad per aprire l’App Store.',
      qrAndroid: 'Sei al computer? Scansiona il codice con il tuo telefono Android per aprire questa pagina sul telefono.',
      screenshotsHeading: 'Guarda l’app prima di installarla',
      screenshotsBody:
        'Questi screenshot provengono dalla vera app SkillQuest con dati di esempio.',
      finalHeading: 'Scegli la piattaforma',
      finalBody:
        'Puoi installare subito l’app su iOS e Android.'
    },
    pricing: {
      metaTitle: 'Prezzi SkillQuest | Famiglia e Premium',
      metaDescription:
        `Famiglia: aiuta i tuoi figli a esercitarsi, con Premium per un massimo di 6 membri, a ${PRICES.it.familyMonthly} al mese. Premium per te: ${PRICES.it.premiumMonthly} al mese.`,
      title: 'Prezzi SkillQuest',
      subtitle:
        'Inizia gratis e senza account. Scegli Famiglia per aiutare i tuoi figli a esercitarsi, oppure Premium per te.',
      billingNote:
        'Gli abbonamenti sono gestiti tramite App Store o Google Play. Lo store mostra il prezzo per il tuo Paese.',
      plans: [
        {
          name: 'Famiglia',
          badge: 'La scelta migliore per le famiglie',
          price: `${PRICES.it.familyMonthly}/mese`,
          cadence: `${PRICES.it.familyYearly}/anno`,
          description:
            'Per i genitori che vogliono aiutare i figli a esercitarsi. Fino a 6 membri.',
          note: 'Per due persone, Famiglia costa già meno di due abbonamenti Premium.',
          groups: [
            {
              title: '',
              features: [
                'Premium per ogni membro della famiglia',
                'Avvia il timer sul tuo telefono e il tempo viene registrato per tuo figlio o tua figlia',
                'Guarda le sue statistiche complete e un rapporto settimanale',
                'Imposta obiettivi per tuo figlio o tua figlia',
                'Invia un incoraggiamento, concorda una ricompensa e crea un programma di pratica',
                'Ricevi un messaggio quando tuo figlio o tua figlia ha fatto pratica per almeno 5 minuti, se attivi questa opzione'
              ]
            }
          ],
          highlighted: true
        },
        {
          name: 'Premium',
          badge: '',
          price: `${PRICES.it.premiumMonthly}/mese`,
          cadence: `${PRICES.it.premiumYearly}/anno`,
          description:
            'Per te: guarda più indietro, fissa più obiettivi e salva le tue serie.',
          note: '',
          groups: [
            {
              title: '',
              features: [
                'Tutto ciò che è gratis',
                'Statistiche per mese e anno, a confronto con il periodo precedente',
                'Analisi: il calendario dei tuoi giorni di pratica, i tuoi record e quando ti eserciti di più',
                'Un obiettivo settimanale per ogni abilità che pratichi e obiettivi a lungo termine, come 100 ore di pianoforte',
                'Serie personalizzata: salva i tuoi giri e le tue pause, come 4 × 25 minuti',
                'Più promemoria, più abilità personali e temi extra'
              ]
            }
          ],
          highlighted: false
        },
        {
          name: 'Gratis',
          badge: '',
          price: PRICES.it.free,
          cadence: 'Inizia subito',
          description:
            'Tutto ciò che ti serve per esercitarti e vedere i tuoi progressi. Puoi iniziare senza account.',
          note: '',
          groups: [
            {
              title: 'Senza account',
              features: [
                'Più di 180 abilità e sei tecniche del timer, tra cui Pomodoro e Deep Work',
                'XP e livelli',
                'Le tue statistiche degli ultimi 30 giorni, per giorno e per settimana',
                'Un obiettivo settimanale per una delle tue abilità',
                'Un promemoria per esercitarti, all’ora che scegli tu',
                'Un widget nella schermata Home con i minuti di oggi e un pulsante che apre il timer'
              ]
            },
            {
              title: 'Con un account gratuito',
              features: [
                'I tuoi progressi su più dispositivi',
                'Un diario di pratica: l’elenco delle tue sessioni degli ultimi 30 giorni',
                'Giorni attivi: conta ogni giorno con almeno 10 minuti di pratica e il tuo totale non si azzera mai',
                'Un’abilità personale, con un nome e un’icona tutti suoi',
                'Temi e stili del timer da sbloccare',
                'Amici (a un bambino serve il permesso di un genitore) e sfide tra adulti',
                'Un gruppo famiglia in cui i genitori possono vedere per quanto tempo ogni figlio si è esercitato negli ultimi 7 giorni'
              ]
            }
          ],
          highlighted: false
        }
      ],
      faq: [
        {
          question: 'Posso iniziare senza pagare?',
          answer:
            'Sì. Timer, abilità, XP, livelli e statistiche per giorno e settimana (fino a 30 giorni indietro) sono gratis, anche senza account. Con un account gratuito hai anche i giorni attivi, gli amici (a un bambino serve il permesso di un genitore) e le sfide tra adulti.'
        },
        {
          question: 'Quanto costa un abbonamento?',
          answer:
            `Famiglia costa ${PRICES.it.familyMonthly} al mese o ${PRICES.it.familyYearly} all’anno. Premium costa ${PRICES.it.premiumMonthly} al mese o ${PRICES.it.premiumYearly} all’anno. Lo store mostra il prezzo per il tuo Paese.`
        },
        {
          question: 'Qual è la differenza tra Premium e Famiglia?',
          answer:
            'Premium è per una persona. Famiglia è per un massimo di 6 membri: tutti hanno Premium e i genitori hanno strumenti in più per aiutare i figli a esercitarsi.'
        },
        {
          question: 'Come posso annullare l’abbonamento?',
          answer:
            'Gli abbonamenti sono gestiti da App Store o Google Play. Puoi annullare l’abbonamento dall’account dello store con cui lo hai attivato.'
        }
      ]
    },
    featuresPage: {
      metaTitle: 'Funzioni SkillQuest | Timer, XP, statistiche, amici, famiglia',
      metaDescription:
        'Scopri le funzioni di SkillQuest: timer di concentrazione, abilità, XP, livelli, statistiche, amici, sfide, strumenti per la famiglia e Modalità ospite.',
      title: 'Funzioni che trasformano la pratica in progresso',
      subtitle:
        'SkillQuest si basa sul ciclo che conta: scegli un’abilità, concentrati, guadagna XP, rivedi i progressi e torna domani.',
      sections: [
        {
          title: 'Traccia qualsiasi abilità',
          body:
            'Usa SkillQuest per studio, sport, musica, lettura, programmazione, creatività o abitudini da rafforzare.'
        },
        {
          title: 'Timer di concentrazione',
          body:
            'Usa Pomodoro, 52-17, Deep Work, Flowtime, Fino all’ora o EMOM. Sono tutte e sei gratis. Con Premium puoi anche salvare una serie personalizzata, con i tuoi giri e le tue pause.'
        },
        {
          title: 'Progressi verificabili',
          body:
            'XP, livelli e grafici mostrano cosa hai davvero praticato. Con un account gratuito vedi anche i giorni attivi e le tue sessioni degli ultimi 30 giorni. I grafici per giorno e settimana sono gratis. Mese e anno sono inclusi in Premium.'
        },
        {
          title: 'Motivazione senza pressioni',
          body:
            'Gli amici e gli strumenti del piano Famiglia ti aiutano a continuare. Le sfide sono per adulti, e un bambino ha amici solo se un genitore lo permette.'
        },
        {
          title: 'Pratica guidata dai genitori',
          body:
            'Con il piano Famiglia, i genitori possono avviare un timer per un figlio, vedere le statistiche complete, concordare obiettivi e ricompense e creare un programma di pratica. Ogni membro ha Premium.'
        }
      ]
    }
  }
} as const;

export type MarketingCopy = (typeof marketingCopy)['en'];
