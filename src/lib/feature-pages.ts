import {routing} from '@/i18n/routing';
import type {Locale, ScreenshotName} from '@/lib/marketing';

// Guides that exist in every locale.
export const translatedFeatureLandingSlugs = [
  'focus-timer',
  'family',
  'skill-tracker',
  'progress-statistics',
  'pomodoro-timer',
  'active-days',
  'friends-challenges',
  'study-timer',
  'deep-work-flowtime',
  'themes',
  'guest-mode'
] as const;

// Guides written for English searches only (decision of 25 November 2026).
// They exist in no other locale: no page (404), no static params, no sitemap
// entry, no place in the guides list and no hreflang link to another language.
// Translate them only once Search Console shows the English pages get
// impressions; a translated guide moves to translatedFeatureLandingSlugs.
export const englishOnlyFeatureLandingSlugs = [
  'reading-timer',
  'homework-timer'
] as const;

const englishOnlyLocales: readonly Locale[] = ['en'];

export type TranslatedFeatureLandingSlug = (typeof translatedFeatureLandingSlugs)[number];
export type EnglishOnlyFeatureLandingSlug = (typeof englishOnlyFeatureLandingSlugs)[number];
export type FeatureLandingSlug = TranslatedFeatureLandingSlug | EnglishOnlyFeatureLandingSlug;

export const featureLandingSlugs: readonly FeatureLandingSlug[] = [
  ...translatedFeatureLandingSlugs,
  ...englishOnlyFeatureLandingSlugs
];

function isTranslatedSlug(slug: string): slug is TranslatedFeatureLandingSlug {
  return translatedFeatureLandingSlugs.some((item) => item === slug);
}

function isEnglishOnlySlug(slug: string): slug is EnglishOnlyFeatureLandingSlug {
  return englishOnlyFeatureLandingSlugs.some((item) => item === slug);
}

// The 4 flagship pages shown in the featured grid on the homepage and
// /features. The rest are still fully built, indexed, and linked, just
// surfaced through the lighter /guides list instead of a big card grid.
export const featuredFeatureLandingSlugs = [
  'focus-timer',
  'family',
  'skill-tracker',
  'progress-statistics'
] as const satisfies readonly TranslatedFeatureLandingSlug[];

export type FeatureLandingPage = {
  slug: FeatureLandingSlug;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  summary: string;
  cardSummary: string;
  screenshot: ScreenshotName;
  primaryCta: string;
  secondaryCta: string;
  sections: Array<{
    title: string;
    body: string;
    bullets: string[];
  }>;
  faq: Array<{
    question: string;
    answer: string;
  }>;
};

type FeatureOverviewCopy = {
  eyebrow: string;
  title: string;
  body: string;
  cta: string;
  guidesCta: string;
};

const featureOverviewCopy: Record<Locale, FeatureOverviewCopy> = {
  nl: {
    eyebrow: 'Functies per behoefte',
    title: 'Ontdek hoe SkillQuest helpt in echte routines',
    body:
      'Van focustimers tot familie-tools: deze pagina’s leggen uit wat SkillQuest doet, voor wie het werkt en welke voortgang zichtbaar wordt.',
    cta: 'Bekijk functie',
    guidesCta: 'Bekijk alle guides'
  },
  en: {
    eyebrow: 'Features by use case',
    title: 'Explore how SkillQuest helps in real routines',
    body:
      'From focus timers to Family tools, these pages explain what SkillQuest does, who it helps, and which progress becomes visible.',
    cta: 'View feature',
    guidesCta: 'Browse all guides'
  },
  de: {
    eyebrow: 'Funktionen nach Bedarf',
    title: 'So hilft SkillQuest in echten Routinen',
    body:
      'Von Fokus-Timern bis zu Familienfunktionen: Diese Seiten zeigen, was SkillQuest kann, wem es hilft und welcher Fortschritt sichtbar wird.',
    cta: 'Funktion ansehen',
    guidesCta: 'Alle Guides ansehen'
  },
  fr: {
    eyebrow: 'Fonctions par usage',
    title: 'Découvre comment SkillQuest t’aide au quotidien',
    body:
      'Des minuteurs de concentration aux outils de l’abonnement familial, ces pages expliquent ce que fait SkillQuest, à qui elle s’adresse et quels progrès deviennent visibles.',
    cta: 'Voir la fonction',
    guidesCta: 'Voir tous les guides'
  },
  es: {
    eyebrow: 'Funciones por necesidad',
    title: 'Descubre cómo SkillQuest ayuda en rutinas reales',
    body:
      'Desde temporizadores de concentración hasta las herramientas de Familia, estas páginas explican qué hace SkillQuest, a quién ayuda y qué progreso se vuelve visible.',
    cta: 'Ver función',
    guidesCta: 'Ver todas las guías'
  },
  it: {
    eyebrow: 'Funzioni per ogni esigenza',
    title: 'Scopri come SkillQuest ti aiuta ogni giorno',
    body:
      'Dai timer di concentrazione agli strumenti del piano Famiglia, queste pagine spiegano cosa fa SkillQuest, a chi serve e quali progressi diventano visibili.',
    cta: 'Scopri la funzione',
    guidesCta: 'Vedi tutte le guide'
  }
};

// Written for parents who search for an app. Every product claim here is also
// made on the English /parents page, the family, focus-timer, guest-mode,
// skill-tracker or progress-statistics guides, or /pricing. The copy speaks to
// parents ("your child") and never says "for kids" or "for children": the app
// is not presented as a service directed to children.
const englishOnlyPages: Record<EnglishOnlyFeatureLandingSlug, FeatureLandingPage> = {
  'reading-timer': {
    slug: 'reading-timer',
    eyebrow: 'Reading Timer',
    title: 'A reading timer that shows your child’s progress',
    metaTitle: 'Reading Timer for Daily Reading Practice | SkillQuest',
    metaDescription:
      'A reading timer app for parents: set 10 minutes, let your child read, and watch the minutes add up as XP and levels. Free to use, no account needed.',
    summary:
      'Set a countdown for your child’s daily reading, 10 minutes or whatever the school asks for. Every minute of reading earns XP for the Reading skill, so your child can see the reading add up.',
    cardSummary:
      'A countdown for daily reading, with XP, levels, and progress your child can see.',
    screenshot: '01-home-progress.png',
    primaryCta: 'Download SkillQuest',
    secondaryCta: 'SkillQuest for parents',
    sections: [
      {
        title: 'A countdown for daily reading',
        body:
          'Choose Reading as the skill, start the timer, and let your child read. SkillQuest started this way: the maker’s son had to read for 10 minutes a day for school, and keeping track with a timer worked better than expected.',
        bullets: [
          'The timer counts down and is set to 10 minutes by default.',
          'Change the length to match what the school or teacher asks for.',
          'The timer keeps running while your child reads; no one needs to watch the screen.'
        ]
      },
      {
        title: 'Reading time turns into visible progress',
        body:
          'Every minute of reading earns 1 XP for the Reading skill. Over the weeks, those minutes become levels and statistics your child can look back on.',
        bullets: [
          'XP and levels for the Reading skill.',
          'Statistics by day and week, up to 30 days back.',
          'With a free account, every day with at least 10 minutes of practice is an active day.',
          'The app rewards practice, not performance.'
        ]
      },
      {
        title: 'Start free, add Family when you want it',
        body:
          'You can start without an account and without paying. With a free account, you can make a family group and see how long your child practiced in the last 7 days. The Family plan adds full statistics and a timer on your own phone that counts for your child.',
        bullets: [
          'Guest Mode: no account or email needed to try it.',
          'Free to install, with no ads.',
          'With Family, you also see a weekly report and can send encouragements or agree on rewards.',
          'Family is €6.99/month or €69.99/year, with Premium for up to 6 members.'
        ]
      }
    ],
    faq: [
      {
        question: 'How long should a child read each day?',
        answer:
          'There is no set rule. Ask what your child’s school recommends. The SkillQuest timer is set to 10 minutes by default, and you can change it to match. A little reading every day is usually easier to keep up than a long session now and then.'
      },
      {
        question: 'Does the reading timer work without an account?',
        answer:
          'Yes. With Guest Mode, your child can use the timer, earn XP, and see progress without an account. Progress is stored on the device. If you create an account later, the app asks if you want to add it. Family features need an account.'
      },
      {
        question: 'Does my child need their own phone?',
        answer:
          'No. SkillQuest runs on iPhone, iPad, and Android, so your child can use a device you already have at home. If your child is still young, the Family plan lets you start the timer on your own phone, and the reading time counts toward your child’s progress.'
      },
      {
        question: 'Isn’t a reading app just more screen time?',
        answer:
          'The timer keeps running while your child reads; no one needs to look at the screen. The screen is only used to start the timer and view the progress afterward.'
      },
      {
        question: 'What does SkillQuest cost?',
        answer:
          'SkillQuest is free to use, with no ads. Premium for one person is €3.99/month or €39.99/year. Family gives Premium to up to 6 members and adds tools for parents, for €6.99/month or €69.99/year.'
      }
    ]
  },
  'homework-timer': {
    slug: 'homework-timer',
    eyebrow: 'Homework Timer',
    title: 'A homework timer that gives homework time a clear start and end',
    metaTitle: 'Homework Timer App for Families | SkillQuest',
    metaDescription:
      'A homework timer app for parents: set a timer for homework time, let it count down, and see the minutes add up as XP and progress. Free, no account needed.',
    summary:
      'Give homework time a fixed length. Start a countdown, let your child work, and see the minutes add up afterward. SkillQuest is a timer with progress, not a homework planner.',
    cardSummary:
      'A countdown for homework time, with the minutes adding up to XP and progress.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Download SkillQuest',
    secondaryCta: 'SkillQuest for parents',
    sections: [
      {
        title: 'A clear block of homework time',
        body:
          'Choose the homework skill and start the timer. It counts down from the length you set and keeps running while your child works; no one needs to watch the screen.',
        bullets: [
          'The timer is set to 10 minutes by default.',
          'Set a longer or shorter time to suit the task.',
          'The screen is only for starting the timer and checking progress afterward.'
        ]
      },
      {
        title: 'See the time add up',
        body:
          'Every minute earns 1 XP for the skill, so the effort counts, not the grade. Over the weeks, you and your child can see how much time went into homework.',
        bullets: [
          'XP and levels per skill.',
          'Statistics by day and week, up to 30 days back.',
          'With a free account, every day with at least 10 minutes of practice is an active day.',
          'Reading or an instrument can be tracked as separate skills.'
        ]
      },
      {
        title: 'Start free, add Family when you want it',
        body:
          'You can start without an account and without paying. With a free account, you can make a family group and see how long your child practiced in the last 7 days. The Family plan lets you start the timer on your own phone and see full statistics.',
        bullets: [
          'Guest Mode: no account or email needed to try it.',
          'Free to install, with no ads.',
          'Family also has a weekly report, encouragements, rewards, and a practice schedule.',
          'Family is €6.99/month or €69.99/year, with Premium for up to 6 members.'
        ]
      }
    ],
    faq: [
      {
        question: 'How long should my child spend on homework each day?',
        answer:
          'That depends on age, school, and class. Ask the school what it expects. In SkillQuest you then set the timer to that length; the default is 10 minutes.'
      },
      {
        question: 'Can SkillQuest keep track of homework assignments?',
        answer:
          'No. SkillQuest is a timer with progress, made for daily practice such as reading or an instrument. It does not list assignments or deadlines. For homework, use it to time the work and see the minutes add up.'
      },
      {
        question: 'Does the homework timer work without an account?',
        answer:
          'Yes. With Guest Mode, your child can use the timer, earn XP, and see progress without an account. Progress is stored on the device. If you create an account later, the app asks if you want to add it. Family features need an account.'
      },
      {
        question: 'Does my child need their own phone?',
        answer:
          'No. SkillQuest runs on iPhone, iPad, and Android, so your child can use a device you already have at home. If your child is still young, the Family plan lets you start the timer on your own phone, and the time counts toward your child’s progress.'
      },
      {
        question: 'What does SkillQuest cost?',
        answer:
          'SkillQuest is free to use, with no ads. Premium for one person is €3.99/month or €39.99/year. Family gives Premium to up to 6 members and adds tools for parents, for €6.99/month or €69.99/year.'
      }
    ]
  }
};

const pages: Record<Locale, Record<TranslatedFeatureLandingSlug, FeatureLandingPage>> = {
  nl: {
    'focus-timer': {
      slug: 'focus-timer',
      eyebrow: 'Focustimer',
      title: 'Een focustimer die je voortgang bijhoudt',
      metaTitle: 'Focus Timer App | Pomodoro, Deep Work en Flowtime | SkillQuest',
      metaDescription:
        'Gebruik SkillQuest als focustimer voor Pomodoro, Deep Work, 52-17, Flowtime, Tot tijdstip en EMOM. Elke sessie telt mee voor XP, levels en voortgang.',
      summary:
        'Start een timer voor de vaardigheid waar je aan werkt. SkillQuest koppelt focusminuten aan XP, levels, statistieken en zichtbare groei.',
      cardSummary:
        'Pomodoro, Deep Work, Flowtime en andere timermodi gekoppeld aan echte voortgang per vaardigheid.',
      screenshot: '02-focus-timer.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'Vergelijk abonnementen',
      sections: [
        {
          title: 'Kies de timer die bij je taak past',
          body:
            'SkillQuest ondersteunt meerdere focusvormen, zodat je niet vastzit aan een enkele Pomodoro-flow.',
          bullets: [
            'Pomodoro voor korte studie- en werksprints.',
            'Deep Work en 52-17 voor langere concentratieblokken.',
            'Flowtime en Tot tijdstip voor flexibele sessies.',
            'EMOM voor intervaltrainingen en actieve routines.'
          ]
        },
        {
          title: 'Elke minuut telt mee voor een vaardigheid',
          body:
            'Een timer staat niet los van je voortgang. Je kiest eerst een vaardigheid en ziet daarna XP, levels en statistieken groeien.',
          bullets: [
            'Verdien XP na afgeronde sessies.',
            'Bekijk je tijd per vaardigheid in je statistieken.',
            'Gebruik slimme pauzes waar de timermodus dit ondersteunt.'
          ]
        },
        {
          title: 'Elke techniek is gratis',
          body:
            'Alle timertechnieken en je eigen duur zijn gratis. Premium geeft je meer statistieken, doelen en thema’s.',
          bullets: [
            'Pomodoro, 52-17, Deep Work en Flowtime zonder kosten.',
            'Stel met Flowtime je eigen duur in.',
            'XP, levels en statistieken per dag en week zijn ook gratis.',
            'Premium kost € 3,99 per maand of € 39,99 per jaar, met je volledige geschiedenis, meer doelen en meer thema’s.'
          ]
        }
      ],
      faq: [
        {
          question: 'Kan ik SkillQuest als Pomodoro-timer gebruiken?',
          answer:
            'Ja. Pomodoro is een ondersteunde timermodus. SkillQuest voegt daar XP, levels en voortgang per vaardigheid aan toe.'
        },
        {
          question: 'Welke timermodi ondersteunt SkillQuest?',
          answer:
            'De app ondersteunt Pomodoro, 52-17, Deep Work, Flowtime, Tot tijdstip en EMOM. Ze zijn allemaal gratis.'
        },
        {
          question: 'Wordt mijn focus automatisch opgeslagen?',
          answer:
            'Afgeronde sessies worden gekoppeld aan de gekozen vaardigheid, zodat XP, statistieken en voortgang zichtbaar worden.'
        }
      ]
    },
    family: {
      slug: 'family',
      eyebrow: 'Familie',
      title: 'Help kinderen oefenen met structuur, doelen en zichtbare voortgang',
      metaTitle: 'Familie-app voor ouders | Timers, doelen en kindstatistieken | SkillQuest',
      metaDescription:
        'Met SkillQuest Familie kunnen ouders timers starten voor kinderen, kindstatistieken bekijken, weekdoelen instellen en aanmoedigingen sturen.',
      summary:
        'Familie geeft ouders houvast zonder de voortgang van het kind over te nemen. Timers, doelen, XP en aanmoedigingen maken oefentijd concreet.',
      cardSummary:
        'Ouders kunnen timers starten, kindstatistieken bekijken, doelen zetten en kinderen positief begeleiden.',
      screenshot: '08-family-progress.png',
      primaryCta: 'Bekijk Familie',
      secondaryCta: 'Download de app',
      sections: [
        {
          title: 'Ouders krijgen inzicht in oefentijd',
          body:
            'Met Familie zien ouders afgeronde sessies en hoe de voortgang zich per vaardigheid ontwikkelt.',
          bullets: [
            'Bekijk sessies, minuten, XP en actieve vaardigheden.',
            'Zie recente activiteit en de verdeling per vaardigheid.',
            'Gebruik voortgang als basis voor gesprekken over school, sport, muziek of creatief werk.'
          ]
        },
        {
          title: 'Start timers voor kinderen',
          body:
            'Ouders en eigenaars kunnen een timer starten voor een kind. De sessie wordt aan het kind gekoppeld, zodat de voortgang daar zichtbaar blijft.',
          bullets: [
            'Kies een kind en een vaardigheid in de familieomgeving.',
            'Maak oefentijd een duidelijke volgende stap.',
            'De timer loopt op je eigen telefoon en de tijd telt voor je kind.'
          ]
        },
        {
          title: 'Werk samen naar een doel',
          body:
            'Met Familie kun je weekdoelen instellen en aanmoedigingen sturen, zodat begeleiding niet alleen uit controle bestaat.',
          bullets: [
            'Zet doelen in minuten of sessies.',
            'Bekijk een weekrapport per kind en krijg een bericht na het oefenen, als je dat aanzet.',
            'Stuur een aanmoediging, spreek een beloning af of maak een oefenschema.',
            'Familie kost € 6,99 per maand of € 69,99 per jaar, met Premium voor maximaal 6 leden.'
          ]
        }
      ],
      faq: [
        {
          question: 'Kunnen ouders timers voor kinderen starten?',
          answer:
            'Ja. Met Familie kunnen ouders en eigenaars timers starten voor kinderen binnen de familieomgeving.'
        },
        {
          question: 'Kan ik de voortgang van mijn kind zien?',
          answer:
            'Ja. In een gratis familiegroep zie je hoe lang je kind de afgelopen 7 dagen heeft geoefend. Met het familieabonnement zie je ook de volledige statistieken, met sessies, minuten, XP, een verdeling per vaardigheid en recente activiteit.'
        },
        {
          question: 'Is Familie hetzelfde als Premium?',
          answer:
            'Nee. Familie is een apart abonnement voor maximaal 6 leden, en iedereen krijgt Premium. Ouders kunnen ook een timer voor een kind starten, de volledige statistieken en een weekrapport bekijken, doelen instellen en aanmoedigingen sturen.'
        },
        {
          question: 'Voor welke leeftijd is SkillQuest bedoeld?',
          answer:
            'SkillQuest is voor volwassenen en kinderen. Onder de toestemmingsleeftijd van je land (13 tot 16 jaar) heeft een kind toestemming van een ouder nodig voor een account. Met Familie kan een ouder ook een timer voor het kind starten.'
        }
      ]
    },
    'skill-tracker': {
      slug: 'skill-tracker',
      eyebrow: 'Skill Tracker',
      title: 'Volg vaardigheden in plaats van losse taken',
      metaTitle: 'Skill Tracker App | XP, levels en oefentijd | SkillQuest',
      metaDescription:
        'SkillQuest is een skill tracker voor studie, sport, muziek, lezen, code, creatief werk en routines. Start timers en volg XP, levels en progressie.',
      summary:
        'SkillQuest helpt je kiezen waar je aan werkt, meet de tijd die je investeert en maakt groei zichtbaar per vaardigheid.',
      cardSummary:
        'Kies een vaardigheid, start een timer en zie XP, levels en voortgang groeien.',
      screenshot: '01-home-progress.png',
      primaryCta: 'Start gratis',
      secondaryCta: 'Bekijk focustimers',
      sections: [
        {
          title: 'Gebouwd rond vaardigheden',
          body:
            'Gebruik SkillQuest voor studie, sport, muziek, lezen, programmeren, creatief werk of elke routine die oefening vraagt.',
          bullets: [
            'Meer dan 180 vaardigheden, plus één eigen vaardigheid met een gratis account.',
            'Met een gratis account kun je favorieten kiezen, zodat je die snel terugvindt.',
            'Elke vaardigheid heeft een naam en uitleg in zes talen.'
          ]
        },
        {
          title: 'Van oefentijd naar progressie',
          body:
            'Elke sessie telt mee voor XP, levels, actieve dagen en statistieken. Daardoor zie je niet alleen wat je wilt doen, maar wat je echt hebt gedaan.',
          bullets: [
            'XP en levels per vaardigheid.',
            'XP als beloning na een afgeronde sessie.',
            'Statistieken per periode en vaardigheid.'
          ]
        },
        {
          title: 'Probeer zonder account',
          body:
            'De gastmodus verlaagt de drempel. Je kunt starten voordat je een account maakt of voortgang synchroniseert.',
          bullets: [
            'Begin meteen met het bijhouden van je vaardigheden.',
            'Maak later een gratis account voor sync, actieve dagen, vrienden en uitdagingen tussen volwassenen.',
            'Je voortgang wordt lokaal op je apparaat opgeslagen.'
          ]
        }
      ],
      faq: [
        {
          question: 'Is SkillQuest een habit tracker?',
          answer:
            'SkillQuest kan routines ondersteunen, maar is sterker als skill tracker: elke focusminuut wordt gekoppeld aan een vaardigheid.'
        },
        {
          question: 'Voor welke vaardigheden kan ik SkillQuest gebruiken?',
          answer:
            'Voor meer dan 180 vaardigheden, van studie, sport en muziek tot lezen, programmeren, creatief werk en persoonlijke routines. Met een account kun je ook eigen vaardigheden toevoegen: 1 gratis, tot 50 met Premium.'
        },
        {
          question: 'Kan ik gratis starten?',
          answer:
            'Ja. Met de gastmodus kun je gratis en zonder account vaardigheden bijhouden.'
        }
      ]
    },
    'progress-statistics': {
      slug: 'progress-statistics',
      eyebrow: 'Voortgang bijhouden',
      title: 'Zie waar je tijd echt naartoe gaat',
      metaTitle: 'App om je voortgang bij te houden | Statistieken en XP | SkillQuest',
      metaDescription:
        'Bekijk SkillQuest-statistieken per dag en week, en met Premium per maand en jaar. Met Familie zien ouders ook de statistieken van hun kind.',
      summary:
        'SkillQuest maakt oefentijd meetbaar met statistieken, een verdeling per vaardigheid, XP en voortgang per periode. Met een gratis account zie je ook je sessies van de laatste 30 dagen.',
      cardSummary:
        'Bekijk sessies, minuten, de verdeling per vaardigheid en trends per periode.',
      screenshot: '04-statistics.png',
      primaryCta: 'Bekijk de app',
      secondaryCta: 'Vergelijk abonnementen',
      sections: [
        {
          title: 'Statistieken per periode',
          body:
            'Bekijk je activiteit gratis per dag en week, tot 30 dagen terug. Met Premium bekijk je ook een maand, een jaar of alles bij elkaar, zodat je patronen over een langere periode ziet.',
          bullets: [
            'Oefentijd en sessies per periode.',
            'Een verdeling per vaardigheid voor beter inzicht.',
            'Met Premium of Familie: vergelijk periodes, bekijk je records en stel langetermijndoelen in.'
          ]
        },
        {
          title: 'Actieve dagen laten regelmaat zien',
          body:
            'Naast tijd en XP telt SkillQuest de dagen waarop je minstens 10 minuten hebt geoefend.',
          bullets: [
            'Een gemiste dag haalt niets van je totaal af.',
            'Actieve dagen zijn gratis met een account.'
          ]
        },
        {
          title: 'Inzicht voor families',
          body:
            'Met Familie kunnen ouders de voortgang van kinderen bekijken en oefentijd bespreekbaar maken.',
          bullets: [
            'Kindstatistieken met sessies, minuten en XP.',
            'De verdeling per vaardigheid en recente activiteit.',
            'Doelen en aanmoedigingen maken begeleiding concreter.'
          ]
        }
      ],
      faq: [
        {
          question: 'Welke statistieken toont SkillQuest?',
          answer:
            'SkillQuest toont onder meer sessies, minuten, een verdeling per vaardigheid en voortgang per periode. Je ziet ook je XP en levels.'
        },
        {
          question: 'Kan ik langetermijntrends bekijken?',
          answer:
            'Ja, met Premium: per maand, per jaar en alles bij elkaar. Statistieken per dag en week, tot 30 dagen terug, zijn gratis.'
        },
        {
          question: 'Kunnen ouders statistieken van kinderen bekijken?',
          answer:
            'Ja. Familie bevat kindstatistieken voor ouders en eigenaars binnen de familieomgeving.'
        }
      ]
    },
    'pomodoro-timer': {
      slug: 'pomodoro-timer',
      eyebrow: 'Pomodoro-timer',
      title: 'Een Pomodoro-timer die is afgestemd op jouw vaardigheden',
      metaTitle: 'Pomodoro-timer-app | Studie- en concentratiesessies | SkillQuest',
      metaDescription:
        'Gebruik SkillQuest als gratis Pomodoro-timer voor studie en werk. Elke sprint van 25 minuten telt mee voor XP, levels en de voortgang van je vaardigheid.',
      summary:
        'Het klassieke 25/5 Pomodoro-ritme zit ingebouwd in SkillQuest, zodat elke sprint XP, levels en vooruitgang oplevert voor de vaardigheid die je aan het oefenen bent.',
      cardSummary:
        'Het klassieke 25/5-focusritme, gekoppeld aan XP, levels en vaardigheidsvooruitgang.',
      screenshot: '02-focus-timer.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'Vergelijk verschillende timertechnieken',
      sections: [
        {
          title: 'De Pomodoro-techniek, zonder aparte app',
          body:
            'Bij de Pomodoro-methode wordt het werk opgedeeld in korte, geconcentreerde sprints met regelmatige pauzes. SkillQuest heeft dit ingebouwd als een van de verschillende timertechnieken, dus je hebt geen aparte Pomodoro-app nodig naast je tracker.',
          bullets: [
            'Concentratiesprints van 25 minuten met ingebouwde pauzes.',
            'Beschikbaar in het gratis pakket, geen abonnement nodig.',
            'Handig voor je studie, werk, lezen of welke vaardigheid je ook bijhoudt.'
          ]
        },
        {
          title: 'Elke sprint telt mee voor een vaardigheid',
          body:
            'Een Pomodoro-timer meet op zichzelf alleen maar de tijd. SkillQuest koppelt elke sprint aan de vaardigheid die je hebt gekozen, zodat je focus zich vertaalt in zichtbare vooruitgang.',
          bullets: [
            'Verdien XP na elke voltooide Pomodoro-sessie.',
            'Bekijk je tijd per vaardigheid in je statistieken.',
            'Met een gratis account verzamel je ook actieve dagen.'
          ]
        },
        {
          title: 'Meer dan alleen Pomodoro als je meer nodig hebt',
          body:
            'Voor sommige taken heb je langere of flexibelere concentratieperiodes nodig dan 25 minuten. SkillQuest biedt ook andere technieken waar je op kunt overschakelen zonder de app te verlaten.',
          bullets: [
            'Deep Work en 52-17 voor langere sessies.',
            'Flowtime en Tot tijdstip voor flexibele tijdsduur.',
            'Elke techniek is gratis. Met Premium kun je ook een eigen reeks bewaren, zoals 4 × 25 minuten.'
          ]
        }
      ],
      faq: [
        {
          question: 'Is de Pomodoro-timer gratis in SkillQuest?',
          answer:
            'Ja. Pomodoro is gratis, net als XP, levels en statistieken per dag en week.'
        },
        {
          question: 'Kan ik de Pomodoro-methode gebruiken om te studeren?',
          answer:
            'Ja. Kies een vaardigheid voor je studie, zoals wiskunde, en start een Pomodoro-timer. Elke sprint telt mee voor die vaardigheid.'
        },
        {
          question: 'Wat gebeurt er als een Pomodoro-sessie afgelopen is?',
          answer:
            'De sessie wordt toegevoegd aan je vaardigheidsstatistieken en levert XP op, dus je concentratietijd vertaalt zich in zichtbare vooruitgang.'
        }
      ]
    },
    'active-days': {
      slug: 'active-days',
      eyebrow: 'Actieve dagen',
      title: 'Actieve dagen: zie hoe regelmatig je oefent',
      metaTitle: 'Actieve dagen | Zie hoe vaak je oefent | SkillQuest',
      metaDescription:
        'SkillQuest telt actieve dagen: elke dag waarop je minstens 10 minuten oefent. Een gemiste dag kost niets, en je totaal gaat nooit terug naar nul.',
      summary:
        'Een dag telt als actieve dag zodra je die dag in totaal minstens 10 minuten oefent. Je totaal gaat alleen omhoog, dus een gemiste dag kost je niets en regelmatig oefenen blijft zichtbaar.',
      cardSummary:
        'Dagen met minstens 10 minuten oefenen tellen op tot een totaal dat nooit terug naar nul gaat.',
      screenshot: '04-statistics.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'Bekijk focustimers',
      sections: [
        {
          title: 'Wat telt als actieve dag',
          body:
            'Oefen op een dag in totaal minstens 10 minuten, met elke timer en elke vaardigheid, en die dag telt als actieve dag.',
          bullets: [
            'Elke volle minuut oefenen levert 1 XP op, dus 10 minuten is 10 XP.',
            'Kortere sessies op dezelfde dag tellen bij elkaar op.',
            'Elke dag telt één keer, hoe lang je ook oefent.'
          ]
        },
        {
          title: 'Een gemiste dag kost niets',
          body:
            'Actieve dagen hoeven niet op elkaar te volgen. Sla je een dag over, dan blijft je totaal precies staan waar het stond.',
          bullets: [
            'Je totaal gaat alleen omhoog en wordt nooit teruggezet.',
            'Er valt niets te beschermen en niets te verliezen.',
            'Pak het weer op wanneer het jou uitkomt.'
          ]
        },
        {
          title: 'Mijlpalen die regelmatig oefenen laten zien',
          body:
            'Over weken en maanden laten actieve dagen zien hoe vaak je echt hebt geoefend, niet alleen hoe lang.',
          bullets: [
            'Mijlpalen bij 7, 30 en 100 actieve dagen, en verder.',
            'Sommige thema’s ontgrendel je bij een bepaald aantal actieve dagen.',
            'Volwassenen kunnen een vriend uitdagen voor een Strijd om actieve dagen.'
          ]
        }
      ],
      faq: [
        {
          question: 'Wat is een actieve dag in SkillQuest?',
          answer:
            'Een dag waarop je in totaal minstens 10 minuten met een timer oefent. Elke dag telt één keer mee voor je totaal.'
        },
        {
          question: 'Wat gebeurt er als ik een dag mis?',
          answer:
            'Niets. Een gemiste dag haalt niets weg: je totaal blijft gelijk en wordt nooit teruggezet.'
        },
        {
          question: 'Zijn actieve dagen gratis?',
          answer:
            'Ja, met een gratis account. XP, levels en statistieken per dag en week zijn ook gratis.'
        }
      ]
    },
    'friends-challenges': {
      slug: 'friends-challenges',
      eyebrow: 'Vrienden & uitdagingen',
      title: 'Maak voortgang een beetje socialer',
      metaTitle: 'Vrienden en uitdagingen | Samen oefenen en volhouden | SkillQuest',
      metaDescription:
        'Voeg vrienden toe, start een XP-race of een Strijd om actieve dagen, en bepaal met de privacy-instellingen van SkillQuest zelf wat je deelt.',
      summary:
        'Voeg vrienden toe, start uitdagingen en zorg voor een stok achter de deur wanneer je dat wilt. Met de privacy-instellingen bepaal je zelf wat je deelt.',
      cardSummary:
        'Vrienden, uitdagingen en een activiteitenfeed, met privacy-instellingen die je zelf bepaalt.',
      screenshot: '01-home-progress.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'Zo werken actieve dagen',
      sections: [
        {
          title: 'Voeg vrienden toe als stok achter de deur',
          body:
            'Voortgang die je alleen bijhoudt, kun je makkelijk negeren. Met vrienden in SkillQuest heb je een stok achter de deur: mensen die je echt kent, kunnen zien of je oefent.',
          bullets: [
            'Stuur en accepteer vriendschapsverzoeken in de app.',
            'Bekijk de statistieken van een vriend als die vriend ze deelt.',
            'Een privacy-schakelaar houdt delen onder jouw controle.'
          ]
        },
        {
          title: 'Uitdagingen met een gedeeld doel',
          body:
            'Een uitdaging maakt van oefenen in je eentje iets wat je samen doet, of het nu een XP-race of een Strijd om actieve dagen is.',
          bullets: [
            'Volwassen vrienden kunnen samen een XP-race of een Strijd om actieve dagen starten.',
            'Volg samen de voortgang van de uitdaging en recente activiteit.',
            'Zie wie voorloopt zonder je eigen voortgang uit het oog te verliezen.'
          ]
        },
        {
          title: 'Een activiteitenfeed voor vrienden',
          body:
            'Vrienden kunnen zien wanneer je een sessie afrondt of een nieuw level bereikt. Zo wordt je voortgang opgemerkt, zonder dat het een openbare feed wordt.',
          bullets: [
            'Afgeronde sessies en nieuwe levels verschijnen vanzelf.',
            'Volwassenen kunnen het delen uitzetten in hun instellingen. Ben je jonger dan 18, dan staat het altijd uit.',
            'Gebouwd voor vrienden en geaccepteerde connecties, geen openbare tijdlijn.'
          ]
        }
      ],
      faq: [
        {
          question: 'Heb ik vrienden nodig om SkillQuest te gebruiken?',
          answer:
            'Nee, vrienden en uitdagingen zijn niet verplicht, en je hebt er een account voor nodig. Uitdagingen zijn voor volwassenen. Ben je jonger dan 18, dan heb je toestemming van een ouder nodig om vrienden toe te voegen.'
        },
        {
          question: 'Kan ik bepalen wat vrienden zien?',
          answer:
            'Ja. Volwassenen kiezen in hun instellingen of vrienden hun voortgang kunnen zien. Ben je jonger dan 18, dan staat delen altijd uit.'
        },
        {
          question: 'Welke soorten uitdagingen kan ik starten?',
          answer:
            'Een XP-race, die je wint met de meeste XP, of een Strijd om actieve dagen, die je wint met de meeste actieve dagen. Beide zijn tussen twee volwassenen en duren 1 tot 30 dagen.'
        }
      ]
    },
    'study-timer': {
      slug: 'study-timer',
      eyebrow: 'Studietimer',
      title: 'Een studietimer die meer bijhoudt dan alleen de klok',
      metaTitle: 'Studietimer-app | Studiesessies bijhouden per vak | SkillQuest',
      metaDescription:
        'Gebruik SkillQuest als studietimer voor examens, huiswerk en herhaling. Houd studietijd per vak bij met XP, levels en statistieken.',
      summary:
        'Maak van studiesessies zichtbare voortgang per vak, met focustimers, XP en statistieken voor wie regelmatig studeert. Dus meer dan alleen een aftelklok.',
      cardSummary:
        'Studiesessies bijgehouden per vak, met XP, levels en statistieken.',
      screenshot: '02-focus-timer.png',
      primaryCta: 'Begin met studeren via SkillQuest',
      secondaryCta: 'Vergelijk focustimers',
      sections: [
        {
          title: 'Houd studietijd per vak bij, niet alleen in totaal',
          body:
            'Kies per vak een vaardigheid, zodat je precies ziet hoe studietijd verdeeld is, niet slechts één gecombineerd getal.',
          bullets: [
            'Kies een vaardigheid per vak, zoals wiskunde, biologie of geschiedenis.',
            'Kies Pomodoro, Deep Work of Flowtime afhankelijk van de taak.',
            'Bekijk totalen per vak en, met een account, je sessies van de laatste 30 dagen.'
          ]
        },
        {
          title: 'Ingebouwde structuur voor examenperiodes',
          body:
            'Studeren voor examens betekent vaak wisselen tussen korte herhalingssprints en langere diepe sessies. SkillQuest ondersteunt beide zonder extra instellen.',
          bullets: [
            'Korte Pomodoro-sprints voor flashcards en snelle herhaling.',
            'Langere Deep Work- of Flowtime-sessies voor proefexamens.',
            'Slimme pauzes, afgestemd op de gekozen techniek.'
          ]
        },
        {
          title: 'Motivatie voor de lange termijn',
          body:
            'Studieroutines zijn makkelijker vol te houden wanneer voortgang zichtbaar is, niet alleen verondersteld.',
          bullets: [
            'XP en levels per vak houden inzet zichtbaar.',
            'Met een gratis account laten actieve dagen zien hoe regelmatig je studeert.',
            'Statistieken tonen welke vakken aandacht krijgen en welke niet.'
          ]
        }
      ],
      faq: [
        {
          question: 'Kan ik studietijd per vak bijhouden?',
          answer:
            'Ja. Kies per vak een vaardigheid, zoals wiskunde of biologie, en SkillQuest houdt tijd, XP en statistieken apart bij voor elk vak.'
        },
        {
          question: 'Welke timer is het beste om te studeren?',
          answer:
            'Pomodoro werkt goed voor herhalingssprints, terwijl Deep Work of Flowtime beter passen bij langere studie- of proefexamensessies.'
        },
        {
          question: 'Is de studietimer gratis?',
          answer:
            'Ja. Vaardigheden bijhouden, Pomodoro, XP en levels horen bij de gratis versie.'
        }
      ]
    },
    'deep-work-flowtime': {
      slug: 'deep-work-flowtime',
      eyebrow: 'Deep Work & Flowtime',
      title: 'Langere focusblokken voor werk dat diepgang vraagt',
      metaTitle: 'Deep Work & Flowtime Timer | Langere focussessies | SkillQuest',
      metaDescription:
        'Gebruik Deep Work, 52-17 en Flowtime in SkillQuest voor langere, ononderbroken focussessies. Gratis, met je eigen duur in Flowtime.',
      summary:
        'Wanneer een taak meer vraagt dan een sprint van 25 minuten, geven Deep Work, 52-17 en Flowtime je langere, flexibele focusblokken die nog steeds meetellen voor XP en voortgang.',
      cardSummary:
        'Deep Work, 52-17 en Flowtime voor langere, flexibele focussessies.',
      screenshot: '02-focus-timer.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'Bekijk alle timertechnieken',
      sections: [
        {
          title: 'Deep Work voor ononderbroken focusblokken',
          body:
            'Deep Work is gemaakt voor langere sessies met één taak, voor werk dat waarde verliest als het elke 25 minuten wordt onderbroken.',
          bullets: [
            'Langere focusblokken dan Pomodoro, gericht op één taak.',
            'Telt mee voor dezelfde XP, levels en statistieken als elke andere sessie.',
            'Gratis, net als elke andere timertechniek.'
          ]
        },
        {
          title: '52-17 voor een vast ritme met lange focusblokken',
          body:
            '52 minuten focus gevolgd door een pauze van 17 minuten is een ritme gebouwd rond natuurlijke aandachtscycli, nuttig voor langere werk- of studieblokken.',
          bullets: [
            'Een vaste verhouding tussen focus en pauze, geïnspireerd op onderzoek.',
            'Geschikt voor werk- of studiesessies van meerdere uren.',
            'Gratis, naast de andere timertechnieken.'
          ]
        },
        {
          title: 'Flowtime voor flexibele, zelfgestuurde sessies',
          body:
            'Met Flowtime kies je zelf hoe lang je werkt, van 1 tot 120 minuten. De sessie telt net zo mee als elke andere.',
          bullets: [
            'Eigen duur, ingesteld door jou in plaats van een vaste techniek.',
            'Geschikt voor creatief werk, programmeren of schrijfsessies.',
            'Slimme pauzes groeien mee met hoelang je hebt gewerkt.'
          ]
        }
      ],
      faq: [
        {
          question: 'Wat is het verschil tussen Deep Work en Flowtime?',
          answer:
            'Deep Work is een langer, vast focusblok, terwijl Flowtime je een eigen duur laat instellen en in je eigen tempo laat werken.'
        },
        {
          question: 'Is 52-17 hetzelfde als Pomodoro?',
          answer:
            'Nee. 52-17 gebruikt langere focusperiodes en pauzes dan het klassieke 25/5-ritme van Pomodoro.'
        },
        {
          question: 'Zijn deze timertechnieken gratis?',
          answer:
            'Ja. Deep Work, 52-17 en Flowtime zijn gratis, inclusief je eigen duur in Flowtime.'
        }
      ]
    },
    themes: {
      slug: 'themes',
      eyebrow: 'Thema’s',
      title: 'Maak SkillQuest jouw app',
      metaTitle: 'App-thema’s en personalisatie | Licht, donker en ontgrendelbaar | SkillQuest',
      metaDescription:
        'SkillQuest heeft een lichte, donkere en systeemmodus, plus thema’s die je met je voortgang ontgrendelt. Zo ziet de app eruit zoals jij wilt.',
      summary:
        'Lichte modus, donkere modus, systeemmodus en een set ontgrendelbare thema’s laten SkillQuest eruitzien en aanvoelen zoals jij wilt, met sommige thema’s gekoppeld aan je eigen voortgang.',
      cardSummary:
        'Licht, donker en systeemmodus, plus thema’s die je ontgrendelt door voortgang.',
      screenshot: '07-themes-profile.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'Bekijk hoe actieve dagen werken',
      sections: [
        {
          title: 'Licht, donker en systeemmodus',
          body:
            'SkillQuest volgt standaard je apparaat, maar je kunt het altijd vastzetten op lichte of donkere modus wanneer je dat wilt.',
          bullets: [
            'Systeemmodus volgt automatisch je apparaat.',
            'Schakel op elk moment handmatig naar lichte of donkere modus.',
            'Elk thema is gebouwd volgens Material 3-standaarden voor consistent contrast.'
          ]
        },
        {
          title: 'Thema’s die je ontgrendelt, niet alleen kiest',
          body:
            'Sommige thema’s zijn gekoppeld aan je voortgang, zodat personalisatie een andere vorm van zichtbare groei wordt, niet slechts een instellingenmenu.',
          bullets: [
            'Ontgrendel extra thema’s door regelmatig te oefenen.',
            'Naast de thema’s die je gratis ontgrendelt, zijn er Premium-thema’s.',
            'Met een gratis account ontgrendel je thema’s door levels en mijlpalen in actieve dagen te halen.'
          ]
        },
        {
          title: 'Personalisatie die consistent blijft',
          body:
            'Thema’s veranderen kleur en sfeer, niet de structuur van de app, dus wisselen van thema betekent nooit opnieuw leren waar dingen staan.',
          bullets: [
            'Consistente layout in elk thema.',
            'Kleuren passen zich aan zonder leesbaarheid of contrast te breken.',
            'Vaardigheden, timers en statistieken werken in elk thema hetzelfde.'
          ]
        }
      ],
      faq: [
        {
          question: 'Ondersteunt SkillQuest donkere modus?',
          answer:
            'Ja. SkillQuest ondersteunt lichte modus, donkere modus en een systeemmodus die je apparaat volgt.'
        },
        {
          question: 'Hoe ontgrendel ik meer thema’s?',
          answer:
            'Met een gratis account ontgrendel je sommige thema’s met je voortgang, zoals levels en actieve dagen. Premium voegt extra thema’s toe.'
        },
        {
          question: 'Veranderen thema’s hoe de app werkt?',
          answer:
            'Nee. Thema’s veranderen alleen het uiterlijk. Vaardigheden, timers en statistieken werken hetzelfde in elk thema.'
        }
      ]
    },
    'guest-mode': {
      slug: 'guest-mode',
      eyebrow: 'Gastmodus',
      title: 'Probeer SkillQuest voordat je een account maakt',
      metaTitle: 'Gastmodus | Probeer SkillQuest zonder account | SkillQuest',
      metaDescription:
        'In de gastmodus van SkillQuest houd je vaardigheden bij, start je focustimers en verdien je XP zonder account. Zo kun je de app rustig proberen.',
      summary:
        'In de gastmodus sla je het aanmelden over. Houd vaardigheden bij, start focustimers en verdien XP op je eigen apparaat, en maak een account wanneer je er klaar voor bent.',
      cardSummary:
        'Houd vaardigheden bij en gebruik focustimers op je eigen apparaat, voordat je een account maakt.',
      screenshot: '01-home-progress.png',
      primaryCta: 'Begin als gast',
      secondaryCta: 'Vergelijk Gratis, Premium & Familie',
      sections: [
        {
          title: 'Geen account nodig om te beginnen',
          body:
            'In de gastmodus open je SkillQuest en begin je direct met het bijhouden van een vaardigheid, zonder je eerst aan te melden.',
          bullets: [
            'Vaardigheden, focustimers, XP en levels werken in de gastmodus.',
            'Voortgang wordt lokaal opgeslagen op je apparaat.',
            'Geen e-mail of account nodig om de app te proberen.'
          ]
        },
        {
          title: 'Maak een account wanneer het zinvol is',
          body:
            'De gastmodus is een startpunt, geen doodlopende weg. Klaar voor synchronisatie, vrienden of uitdagingen? Maak dan een account. De app vraagt daarna of je je voortgang als gast wilt toevoegen.',
          bullets: [
            'Je kiest zelf of je voortgang als gast meegaat.',
            'Ontgrendelt synchronisatie tussen apparaten, vrienden en uitdagingen.',
            'Geen druk om te beslissen voordat je de app hebt geprobeerd.'
          ]
        },
        {
          title: 'Wat beperkt blijft in de gastmodus',
          body:
            'Voor sommige functies heb je een account nodig, zoals vrienden, actieve dagen, extra thema’s en synchronisatie tussen apparaten.',
          bullets: [
            'Vrienden en uitdagingen vereisen een account.',
            'Voor een familiegroep heb je een account nodig. Om een timer voor je kind te starten en de volledige statistieken te zien, heb je ook het familieabonnement nodig.',
            'Je voortgang als gast staat alleen op je apparaat totdat je die aan een account toevoegt.'
          ]
        }
      ],
      faq: [
        {
          question: 'Heb ik een account nodig om SkillQuest te gebruiken?',
          answer:
            'Nee. In de gastmodus houd je vaardigheden bij en gebruik je focustimers zonder een account aan te maken.'
        },
        {
          question: 'Wat gebeurt er met mijn voortgang als ik later een account maak?',
          answer:
            'De app vraagt of je die aan je nieuwe account wilt toevoegen. Doe dat binnen 7 dagen nadat je het account hebt gemaakt, want daarna kan het niet meer.'
        },
        {
          question: 'Wat kan ik niet doen in de gastmodus?',
          answer:
            'Hiervoor heb je een account nodig: vrienden, uitdagingen, een familiegroep, actieve dagen, een oefenlogboek, een eigen vaardigheid, extra thema’s en je voortgang op meer dan één apparaat.'
        }
      ]
    }
  },
  en: {
    'focus-timer': {
      slug: 'focus-timer',
      eyebrow: 'Focus Timer',
      title: 'A focus timer that keeps progress visible',
      metaTitle: 'Focus Timer App | Pomodoro, Deep Work, and Flowtime | SkillQuest',
      metaDescription:
        'Use SkillQuest as a focus timer for Pomodoro, Deep Work, 52-17, Flowtime, Until Time, and EMOM. Each session counts toward XP, levels, and progress.',
      summary:
        'Start a timer for the skill you are building. SkillQuest connects focused minutes to XP, levels, statistics, and visible growth.',
      cardSummary:
        'Pomodoro, Deep Work, Flowtime, and other timer modes connected to real skill progress.',
      screenshot: '02-focus-timer.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'Compare plans',
      sections: [
        {
          title: 'Choose the timer for the work ahead',
          body:
            'SkillQuest supports multiple focus methods, so you are not locked into one Pomodoro workflow.',
          bullets: [
            'Pomodoro for short study and work sprints.',
            'Deep Work and 52-17 for longer concentration blocks.',
            'Flowtime and Until Time for flexible sessions.',
            'EMOM for interval training and active routines.'
          ]
        },
        {
          title: 'Every minute belongs to a skill',
          body:
            'A timer is not separate from progress. Choose a skill first, then watch XP, levels, and statistics grow.',
          bullets: [
            'Earn XP after completed sessions.',
            'See your time per skill in statistics.',
            'Use smart breaks where supported by the timer mode.'
          ]
        },
        {
          title: 'Every technique is free',
          body:
            'All timer techniques and your own duration are free. Premium adds more statistics, goals, and themes.',
          bullets: [
            'Pomodoro, 52-17, Deep Work, and Flowtime at no cost.',
            'Set your own duration with Flowtime.',
            'XP, levels, and statistics by day and week are free too.',
            'Premium is €3.99/month or €39.99/year, with full history, more goals, and themes.'
          ]
        }
      ],
      faq: [
        {
          question: 'Can I use SkillQuest as a Pomodoro timer?',
          answer:
            'Yes. Pomodoro is supported, with XP, levels, and progress per skill added on top.'
        },
        {
          question: 'Which timer methods does SkillQuest support?',
          answer:
            'The app supports Pomodoro, 52-17, Deep Work, Flowtime, Until Time, and EMOM. All of them are free.'
        },
        {
          question: 'Is my focus progress saved?',
          answer:
            'Completed sessions are linked to the selected skill, making XP, statistics, and progress visible.'
        }
      ]
    },
    family: {
      slug: 'family',
      eyebrow: 'Family',
      title: 'Help children practice with structure, goals, and visible progress',
      metaTitle: 'Family App for Parents | Timers, Goals, and Child Stats | SkillQuest',
      metaDescription:
        'With SkillQuest Family, parents can start timers for children, view child statistics, set weekly goals, and send encouragements.',
      summary:
        'Family gives parents structure without taking over a child’s progress. Timers, goals, XP, and encouragements make practice time concrete.',
      cardSummary:
        'Parents can start timers, view child statistics, set goals, and support children with positive feedback.',
      screenshot: '08-family-progress.png',
      primaryCta: 'View Family',
      secondaryCta: 'Download the app',
      sections: [
        {
          title: 'Parents get insight into practice time',
          body:
            'With Family, parents can see finished sessions and how progress develops by skill.',
          bullets: [
            'View sessions, minutes, XP, and active skills.',
            'See recent activity and skill breakdowns.',
            'Use visible effort to support conversations about school, sports, music, or creative work.'
          ]
        },
        {
          title: 'Start timers for children',
          body:
            'Parents and owners can start a timer for a child. The session is linked to the child, so progress stays visible there.',
          bullets: [
            'Choose a child and skill from the family setup.',
            'Turn practice time into a clear next step.',
            'The timer runs on your own phone, and the time counts for your child.'
          ]
        },
        {
          title: 'Work toward goals together',
          body:
            'Family supports weekly goals and encouragements, so guidance is not just control.',
          bullets: [
            'Set goals in minutes or sessions.',
            'See a weekly report per child, and get a message after practice if you switch it on.',
            'Send an encouragement, agree on a reward, or make a practice schedule.',
            'Family is €6.99/month or €69.99/year, with Premium for up to 6 members.'
          ]
        }
      ],
      faq: [
        {
          question: 'Can parents start timers for children?',
          answer:
            'Yes. With Family, parents and owners can start timers for children inside the family setup.'
        },
        {
          question: 'Can I view my child’s progress?',
          answer:
            'Yes. In a free family group, you see how long your child practiced in the last 7 days. The Family plan adds full statistics with sessions, minutes, XP, skill breakdowns, and recent activity.'
        },
        {
          question: 'Is Family included in Premium?',
          answer:
            'No. Family is a separate subscription for up to 6 members, and everyone gets Premium. Parents can also start a timer for a child, see full statistics and a weekly report, set goals, and send encouragements.'
        },
        {
          question: 'What age is SkillQuest for?',
          answer:
            'SkillQuest is for adults and children. Below the age of consent in your country (13 to 16), a child needs a parent’s permission for an account. With Family, a parent can also start a timer for the child.'
        }
      ]
    },
    'skill-tracker': {
      slug: 'skill-tracker',
      eyebrow: 'Skill Tracker',
      title: 'Track skills instead of loose tasks',
      metaTitle: 'Skill Tracker App | XP, Levels, and Practice Time | SkillQuest',
      metaDescription:
        'SkillQuest is a skill tracker for study, sports, music, reading, coding, creative work, and routines. Start timers and track XP, levels, and progress.',
      summary:
        'SkillQuest helps you choose what to practice, measure the time you invest, and make growth visible by skill.',
      cardSummary:
        'Choose a skill, start a timer, and watch XP, levels, and progress grow.',
      screenshot: '01-home-progress.png',
      primaryCta: 'Start free',
      secondaryCta: 'View focus timers',
      sections: [
        {
          title: 'Built around skills',
          body:
            'Use SkillQuest for study, sports, music, reading, coding, creative work, or any routine that needs practice.',
          bullets: [
            'More than 180 skills, plus one of your own with a free account.',
            'With a free account, you can mark favorites for quick access.',
            'Skill names and search data are localized.'
          ]
        },
        {
          title: 'From practice time to progress',
          body:
            'Every session feeds XP, levels, active days, and statistics, so you see what you actually practiced.',
          bullets: [
            'XP and levels per skill.',
            'Session rewards after completed focus.',
            'Statistics by period and skill.'
          ]
        },
        {
          title: 'Try before creating an account',
          body:
            'Guest Mode lowers the barrier. Start before creating an account or syncing progress.',
          bullets: [
            'Start with core skill tracking immediately.',
            'Create a free account later for sync, active days, friends, and challenges between adults.',
            'Your progress is stored locally on your device.'
          ]
        }
      ],
      faq: [
        {
          question: 'Is SkillQuest a habit tracker?',
          answer:
            'SkillQuest can support routines, but it is stronger as a skill tracker: each focused minute is linked to a skill.'
        },
        {
          question: 'Which skills can I track?',
          answer:
            'More than 180, for study, sports, music, reading, coding, creative work, and personal routines. With an account, you can also add your own: 1 for free, up to 50 with Premium.'
        },
        {
          question: 'Can I start for free?',
          answer:
            'Yes. SkillQuest includes a free start with Guest Mode and core skill tracking.'
        }
      ]
    },
    'progress-statistics': {
      slug: 'progress-statistics',
      eyebrow: 'Progress Tracking',
      title: 'See where your time actually goes',
      metaTitle: 'Progress Tracking App | Stats, XP, and Skill Breakdown | SkillQuest',
      metaDescription:
        'View SkillQuest statistics by day and week, and with Premium by month and year. With Family, parents also see their child’s statistics.',
      summary:
        'SkillQuest makes practice time measurable with statistics, skill breakdowns, XP, and progress by period. With a free account, you also see your sessions of the last 30 days.',
      cardSummary:
        'Review sessions, minutes, skill breakdowns, and trends by period.',
      screenshot: '04-statistics.png',
      primaryCta: 'View the app',
      secondaryCta: 'Compare plans',
      sections: [
        {
          title: 'Statistics by period',
          body:
            'Review your activity by day and week for free, up to 30 days back. Premium adds month, year, and all time, so you see patterns over a longer time.',
          bullets: [
            'Practice time and sessions by period.',
            'Skill breakdowns for better insight.',
            'With Premium or Family: compare periods, see your records, and set long-term goals.'
          ]
        },
        {
          title: 'Active days show regular practice',
          body:
            'Next to time and XP, SkillQuest counts the days on which you practiced at least 10 minutes.',
          bullets: [
            'A missed day takes nothing away from your total.',
            'Active days are free with an account.'
          ]
        },
        {
          title: 'Insight for families',
          body:
            'With Family, parents can review child progress and make practice time easier to discuss.',
          bullets: [
            'Child stats with sessions, minutes, and XP.',
            'Skill breakdowns and recent activity.',
            'Goals and encouragements make guidance more concrete.'
          ]
        }
      ],
      faq: [
        {
          question: 'Which statistics does SkillQuest show?',
          answer:
            'SkillQuest shows sessions, minutes, skill breakdowns, and progress by period. You also see your XP and levels.'
        },
        {
          question: 'Can I view long-term trends?',
          answer:
            'Yes, with Premium: by month, by year, and all time. Day and week, up to 30 days back, are free.'
        },
        {
          question: 'Can parents view children’s statistics?',
          answer:
            'Yes. Family includes child statistics for parents and owners inside the family setup.'
        }
      ]
    },
    'pomodoro-timer': {
      slug: 'pomodoro-timer',
      eyebrow: 'Pomodoro Timer',
      title: 'A Pomodoro timer built around your skills',
      metaTitle: 'Pomodoro Timer App | Study & Focus Sessions | SkillQuest',
      metaDescription:
        'Use SkillQuest as a free Pomodoro timer for studying and focused work. Every 25-minute sprint counts toward XP, levels, and skill progress.',
      summary:
        'The classic 25/5 Pomodoro rhythm, built into SkillQuest so every sprint feeds XP, levels, and progress for the skill you are practicing.',
      cardSummary:
        'The classic 25/5 focus rhythm, connected to XP, levels, and skill progress.',
      screenshot: '02-focus-timer.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'Compare timer techniques',
      sections: [
        {
          title: 'The Pomodoro technique, without the separate app',
          body:
            'Pomodoro splits work into short, focused sprints with regular breaks. SkillQuest builds this in as one of several timer techniques, so you do not need a separate Pomodoro app next to your tracker.',
          bullets: [
            '25-minute focus sprints with built-in breaks.',
            'Available on the free tier, no subscription required.',
            'Works for studying, work tasks, reading, or any skill you track.'
          ]
        },
        {
          title: 'Every sprint counts toward a skill',
          body:
            'A Pomodoro timer on its own only measures time. SkillQuest links each sprint to the skill you chose, so focus becomes visible progress.',
          bullets: [
            'Earn XP after every completed Pomodoro session.',
            'See your time per skill in your statistics.',
            'With a free account, you also collect active days.'
          ]
        },
        {
          title: 'Beyond Pomodoro when you need more',
          body:
            'Some tasks need longer or more flexible focus blocks than 25 minutes. SkillQuest includes other techniques you can switch to without leaving the app.',
          bullets: [
            'Deep Work and 52-17 for longer sessions.',
            'Flowtime and Until Time for flexible durations.',
            'Every technique is free. Premium lets you save your own series, such as 4 × 25 minutes.'
          ]
        }
      ],
      faq: [
        {
          question: 'Is the Pomodoro timer free in SkillQuest?',
          answer:
            'Yes. Pomodoro is free, along with XP, levels, and statistics by day and week.'
        },
        {
          question: 'Can I use Pomodoro for studying?',
          answer:
            'Yes. Choose a study skill, such as mathematics, and start a Pomodoro timer. Each sprint counts toward that skill.'
        },
        {
          question: 'What happens after a Pomodoro session ends?',
          answer:
            'The session is added to your skill statistics and earns XP, so your focus time turns into visible progress.'
        }
      ]
    },
    'active-days': {
      slug: 'active-days',
      eyebrow: 'Active Days',
      title: 'Active days: see how regularly you practice',
      metaTitle: 'Active Days | See How Often You Practice | SkillQuest',
      metaDescription:
        'SkillQuest counts active days: every day with at least 10 minutes of practice. A missed day takes nothing away, and your total never resets.',
      summary:
        'A day counts as an active day once you practice for at least 10 minutes in total that day. Your total only goes up, so a missed day costs you nothing and regular practice still shows.',
      cardSummary:
        'Days with at least 10 minutes of practice add up to a total that never resets.',
      screenshot: '04-statistics.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'View focus timers',
      sections: [
        {
          title: 'What counts as an active day',
          body:
            'Practice for at least 10 minutes in total on a day, with any timer and any skill, and that day counts as an active day.',
          bullets: [
            'Every full minute of practice earns 1 XP, so 10 minutes earns 10 XP.',
            'Shorter sessions on the same day add up.',
            'Each day counts once, however long you practice.'
          ]
        },
        {
          title: 'A missed day costs nothing',
          body:
            'Active days do not have to follow each other. Skip a day and your total stays exactly where it was.',
          bullets: [
            'Your total only goes up and never resets.',
            'There is nothing to protect and nothing to lose.',
            'Pick up again whenever it suits you.'
          ]
        },
        {
          title: 'Milestones that show regular practice',
          body:
            'Over weeks and months, active days show how often you actually practiced, not just how long.',
          bullets: [
            'Milestones at 7, 30, and 100 active days, and beyond.',
            'Some themes unlock when you reach a number of active days.',
            'Adults can challenge a friend to an Active Days Battle.'
          ]
        }
      ],
      faq: [
        {
          question: 'What is an active day in SkillQuest?',
          answer:
            'A day on which you practice for at least 10 minutes in total with a timer. Each day counts once toward your total.'
        },
        {
          question: 'What happens if I miss a day?',
          answer:
            'Nothing. A missed day takes nothing away: your total stays the same and never resets.'
        },
        {
          question: 'Are active days free?',
          answer:
            'Yes, with a free account. XP, levels, and statistics by day and week are free too.'
        }
      ]
    },
    'friends-challenges': {
      slug: 'friends-challenges',
      eyebrow: 'Friends & Challenges',
      title: 'Make progress a little more social',
      metaTitle: 'Friends & Challenges App | Accountability for Focus & Skills | SkillQuest',
      metaDescription:
        'Add friends, join XP Race and Active Days challenges, and share progress on your own terms with SkillQuest social features and privacy controls.',
      summary:
        'Add friends, start challenges, and get accountability when you want it, with privacy controls that keep sharing on your own terms.',
      cardSummary:
        'Friends, challenges, and an activity feed, with privacy controls you control.',
      screenshot: '01-home-progress.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'How active days work',
      sections: [
        {
          title: 'Add friends for real accountability',
          body:
            'Progress tracked alone can be easy to ignore. Adding friends inside SkillQuest brings in the kind of accountability that comes from people you actually know.',
          bullets: [
            'Send and accept friend requests inside the app.',
            'See a friend’s stats when that friend shares them.',
            'A privacy toggle keeps sharing under your control.'
          ]
        },
        {
          title: 'Challenges that work toward a shared goal',
          body:
            'Challenges turn individual practice into a shared push, whether that is an XP Race or an Active Days Battle.',
          bullets: [
            'Adult friends can start an XP Race or an Active Days Battle together.',
            'Track challenge progress and recent activity together.',
            'See who is ahead without losing sight of your own progress.'
          ]
        },
        {
          title: 'An activity feed for friends',
          body:
            'Friends can see when you finish a session or reach a new level, so progress gets noticed without turning into a public feed.',
          bullets: [
            'Finished sessions and new levels show up by themselves.',
            'Adults can turn sharing off in their settings. For anyone under 18, it is always off.',
            'Built for friends and accepted connections, not a public timeline.'
          ]
        }
      ],
      faq: [
        {
          question: 'Do I need friends to use SkillQuest?',
          answer:
            'No, they are optional, and you need an account for them. Challenges are for adults. Anyone under 18 needs a parent’s permission to add friends.'
        },
        {
          question: 'Can I control what friends see?',
          answer:
            'Yes. Adults choose in their settings whether friends can see their progress. For anyone under 18, sharing is always off.'
        },
        {
          question: 'What kinds of challenges can I start?',
          answer:
            'An XP Race for the most XP, or an Active Days Battle for the most active days. Both are between two adults and last from 1 to 30 days.'
        }
      ]
    },
    'study-timer': {
      slug: 'study-timer',
      eyebrow: 'Study Timer',
      title: 'A study timer that tracks more than the clock',
      metaTitle: 'Study Timer App | Track Study Sessions by Subject | SkillQuest',
      metaDescription:
        'Use SkillQuest as a study timer for exams, homework, and revision. Track study time per subject with XP, levels, and statistics.',
      summary:
        'Turn study sessions into visible progress per subject, with focus timers, XP, and statistics built for repeated studying, not just a single countdown.',
      cardSummary:
        'Study sessions tracked per subject, with XP, levels, and statistics.',
      screenshot: '02-focus-timer.png',
      primaryCta: 'Start studying with SkillQuest',
      secondaryCta: 'Compare focus timers',
      sections: [
        {
          title: 'Track study time per subject, not just in total',
          body:
            'Pick a skill for each subject, so you can see exactly how study time is split, not just one combined number.',
          bullets: [
            'Pick a skill per subject, such as mathematics, biology, or history.',
            'Choose Pomodoro, Deep Work, or Flowtime depending on the task.',
            'See totals per subject and, with an account, your sessions of the last 30 days.'
          ]
        },
        {
          title: 'Built-in structure for exam periods',
          body:
            'Studying for exams often means switching between short review sprints and longer deep sessions. SkillQuest supports both without extra setup.',
          bullets: [
            'Short Pomodoro sprints for flashcards and quick review.',
            'Longer Deep Work or Flowtime sessions for practice exams.',
            'Smart breaks matched to the technique you choose.'
          ]
        },
        {
          title: 'Motivation for the long haul',
          body:
            'Study routines are easier to keep up when progress is visible, not just implied.',
          bullets: [
            'XP and levels per subject keep effort visible.',
            'With a free account, active days show how regularly you study.',
            'Statistics show which subjects are getting attention and which are not.'
          ]
        }
      ],
      faq: [
        {
          question: 'Can I track study time per subject?',
          answer:
            'Yes. Pick a skill for each subject, such as mathematics or biology, and SkillQuest tracks time, XP, and statistics separately for each one.'
        },
        {
          question: 'Which timer is best for studying?',
          answer:
            'Pomodoro works well for review sprints, while Deep Work or Flowtime suit longer study or practice-exam sessions.'
        },
        {
          question: 'Is the study timer free?',
          answer:
            'Yes. Skill tracking, Pomodoro, XP, and levels are available on the free tier.'
        }
      ]
    },
    'deep-work-flowtime': {
      slug: 'deep-work-flowtime',
      eyebrow: 'Deep Work & Flowtime',
      title: 'Longer focus blocks for work that needs depth',
      metaTitle: 'Deep Work & Flowtime Timer | Longer Focus Sessions | SkillQuest',
      metaDescription:
        'Use Deep Work, 52-17, and Flowtime in SkillQuest for longer, uninterrupted focus sessions. Free, with your own duration in Flowtime.',
      summary:
        'When a task needs more than a 25-minute sprint, Deep Work, 52-17, and Flowtime give you longer, flexible focus blocks that still count toward XP and progress.',
      cardSummary:
        'Deep Work, 52-17, and Flowtime for longer, flexible focus sessions.',
      screenshot: '02-focus-timer.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'View all timer techniques',
      sections: [
        {
          title: 'Deep Work for uninterrupted focus blocks',
          body:
            'Deep Work is built for extended, single-task sessions, for the kind of work that loses value if it gets interrupted every 25 minutes.',
          bullets: [
            'Longer focus blocks than Pomodoro, aimed at a single task.',
            'Counts toward the same XP, levels, and statistics as any other session.',
            'Free, like every other timer technique.'
          ]
        },
        {
          title: '52-17 for a structured long-focus rhythm',
          body:
            '52 minutes of focus followed by a 17-minute break is a rhythm built around natural attention cycles, useful for longer work or study blocks.',
          bullets: [
            'A fixed, research-inspired focus-to-break ratio.',
            'Good for multi-hour work or study sessions.',
            'Free, alongside the other timer techniques.'
          ]
        },
        {
          title: 'Flowtime for flexible, self-paced sessions',
          body:
            'With Flowtime, you choose how long you work, from 1 to 120 minutes. The session counts like any other.',
          bullets: [
            'Custom duration, set by you rather than a fixed technique.',
            'Suited to creative work, coding, or writing sessions.',
            'Smart breaks scale with how long you focused.'
          ]
        }
      ],
      faq: [
        {
          question: 'What is the difference between Deep Work and Flowtime?',
          answer:
            'Deep Work is a longer, fixed-style focus block, while Flowtime lets you set a custom duration and work at your own pace.'
        },
        {
          question: 'Is 52-17 the same as Pomodoro?',
          answer:
            'No. 52-17 uses longer focus periods and breaks than the classic 25/5 Pomodoro rhythm.'
        },
        {
          question: 'Are these timer techniques free?',
          answer:
            'Yes. Deep Work, 52-17, and Flowtime are free, including your own duration in Flowtime.'
        }
      ]
    },
    themes: {
      slug: 'themes',
      eyebrow: 'Themes',
      title: 'Make SkillQuest feel like your app',
      metaTitle: 'App Themes & Personalization | Light, Dark & Unlockable Themes | SkillQuest',
      metaDescription:
        'SkillQuest supports light, dark, and system mode plus unlockable themes tied to your progress, so the app looks the way you want it to.',
      summary:
        'Light mode, dark mode, system mode, and a set of unlockable themes let SkillQuest look and feel the way you want, with some themes tied to your own progress.',
      cardSummary:
        'Light, dark, and system mode, plus themes you unlock through progress.',
      screenshot: '07-themes-profile.png',
      primaryCta: 'Download SkillQuest',
      secondaryCta: 'See how active days work',
      sections: [
        {
          title: 'Light, dark, and system mode',
          body:
            'SkillQuest follows your device by default, but you can lock it to light or dark mode whenever you prefer.',
          bullets: [
            'System mode matches your device automatically.',
            'Switch to light or dark mode manually at any time.',
            'Every theme is built to Material 3 standards for consistent contrast.'
          ]
        },
        {
          title: 'Themes you unlock, not just pick',
          body:
            'Some themes are tied to your progress, so personalization becomes another form of visible growth, not just a settings menu.',
          bullets: [
            'Unlock additional themes through consistent progress.',
            'Free unlocks sit alongside Premium theme options.',
            'With a free account, themes unlock as you reach levels and active-day milestones.'
          ]
        },
        {
          title: 'Personalization that stays consistent',
          body:
            'Themes change color and mood, not the structure of the app, so switching themes never means relearning where things are.',
          bullets: [
            'Consistent layout across every theme.',
            'Colors adapt without breaking readability or contrast.',
            'Works the same across skill tracking, timers, and statistics.'
          ]
        }
      ],
      faq: [
        {
          question: 'Does SkillQuest support dark mode?',
          answer:
            'Yes. SkillQuest supports light mode, dark mode, and a system mode that follows your device.'
        },
        {
          question: 'How do I unlock more themes?',
          answer:
            'With a free account, some themes unlock through your progress, such as levels and active days. Premium adds extra themes.'
        },
        {
          question: 'Do themes change how the app works?',
          answer:
            'No. Themes change appearance only. Skill tracking, timers, and statistics work the same across every theme.'
        }
      ]
    },
    'guest-mode': {
      slug: 'guest-mode',
      eyebrow: 'Guest Mode',
      title: 'Try SkillQuest before creating an account',
      metaTitle: 'Guest Mode | Try SkillQuest Without an Account | SkillQuest',
      metaDescription:
        'SkillQuest Guest Mode lets you track skills, run focus timers, and earn XP locally before creating an account, so you can try it risk-free.',
      summary:
        'Guest Mode removes the signup step. Track skills, run focus timers, and earn XP locally on your device, then create an account whenever you are ready.',
      cardSummary:
        'Try core skill tracking and focus timers locally, before creating an account.',
      screenshot: '01-home-progress.png',
      primaryCta: 'Start as a guest',
      secondaryCta: 'Compare Free, Premium & Family',
      sections: [
        {
          title: 'No account needed to get started',
          body:
            'Guest Mode lets you open SkillQuest and start tracking a skill immediately, with no signup step in the way.',
          bullets: [
            'Core skill tracking, focus timers, XP, and levels work in Guest Mode.',
            'Progress is stored locally on your device.',
            'No email or account required to try the app.'
          ]
        },
        {
          title: 'Create an account when it makes sense',
          body:
            'Guest Mode is a starting point, not a dead end. When you are ready for sync, friends, or challenges, create an account. The app then asks if you want to add your guest progress.',
          bullets: [
            'You choose whether your guest progress comes along.',
            'Unlocks sync across devices, friends, and challenges.',
            'No pressure to decide before you have tried the app.'
          ]
        },
        {
          title: 'What stays limited in Guest Mode',
          body:
            'Some features need an account, such as friends, active days, extra themes, and sync between devices.',
          bullets: [
            'Friends and challenges need an account.',
            'A family group needs an account. A timer for your child and full statistics also need the Family subscription.',
            'Guest progress is only on your device until you add it to an account.'
          ]
        }
      ],
      faq: [
        {
          question: 'Do I need an account to use SkillQuest?',
          answer:
            'No. Guest Mode lets you use core skill tracking and focus timers without creating an account.'
        },
        {
          question: 'What happens to my progress if I create an account later?',
          answer:
            'The app asks if you want to add it to your new account. Say yes within 7 days of signing up, because it can no longer be added after that.'
        },
        {
          question: 'What can I not do in Guest Mode?',
          answer:
            'These need an account: friends, challenges, a family group, active days, a practice log, a skill of your own, extra themes, and seeing your progress on more than one device.'
        }
      ]
    }
  },
  de: {} as Record<TranslatedFeatureLandingSlug, FeatureLandingPage>,
  fr: {} as Record<TranslatedFeatureLandingSlug, FeatureLandingPage>,
  es: {} as Record<TranslatedFeatureLandingSlug, FeatureLandingPage>,
  it: {} as Record<TranslatedFeatureLandingSlug, FeatureLandingPage>
};

pages.de = {
  'focus-timer': {
    ...pages.en['focus-timer'], eyebrow: 'Fokus-Timer',
    title: 'Ein Focus Timer, der deinen Fortschritt sichtbar macht',
    metaTitle: 'Focus Timer App | Pomodoro, Deep Work und Flowtime | SkillQuest',
    metaDescription:
      'Nutze SkillQuest als Fokus-Timer für Pomodoro, Deep Work, 52-17, Flowtime, Bis Uhrzeit und EMOM. Jede Sitzung zählt für XP, Level und Fortschritt.',
    summary:
      'Starte einen Timer für die Fähigkeit, an der du arbeitest. SkillQuest verbindet Fokusminuten mit XP, Levels, Statistiken und sichtbarem Wachstum.',
    cardSummary:
      'Pomodoro, Deep Work, Flowtime und weitere Timer-Modi, verbunden mit echtem Fortschritt pro Fähigkeit.',
    primaryCta: 'SkillQuest herunterladen',
    secondaryCta: 'Abos vergleichen',
    sections: [
      {
        title: 'Wähle den Timer, der zu deiner Aufgabe passt',
        body:
          'SkillQuest unterstützt mehrere Fokusmethoden, damit du nicht auf einen einzigen Pomodoro-Ablauf festgelegt bist.',
        bullets: [
          'Pomodoro für kurze Lern- und Arbeitsphasen.',
          'Deep Work und 52-17 für längere Konzentrationsblöcke.',
          'Flowtime und Bis Uhrzeit für flexible Sitzungen.',
          'EMOM für Intervalltraining und aktive Routinen.'
        ]
      },
      {
        title: 'Jede Minute zählt für eine Fähigkeit',
        body:
          'Ein Timer steht nicht getrennt vom Fortschritt. Du wählst zuerst eine Fähigkeit und siehst danach XP, Levels und Statistiken wachsen.',
        bullets: [
          'Verdiene XP nach abgeschlossenen Sitzungen.',
          'Verfolge Fokuszeit pro Fähigkeit.',
          'Sieh in deinen Statistiken, wie sich deine Zeit auf deine Fähigkeiten verteilt.',
          'Mit einem kostenlosen Konto sammelst du auch aktive Tage.'
        ]
      },
      {
        title: 'Jede Technik ist kostenlos',
        body:
          'Alle Timer-Techniken sind kostenlos, auch mit deiner eigenen Dauer. Premium bringt mehr Statistiken, Ziele und Designs.',
        bullets: [
          'Pomodoro, 52-17, Deep Work und Flowtime ohne Kosten.',
          'Lege mit Flowtime deine eigene Dauer fest.',
          'XP, Levels und Statistiken nach Tag und Woche sind ebenfalls kostenlos.',
          'Premium kostet 3,99 € pro Monat oder 39,99 € pro Jahr, mit dem gesamten Verlauf, mehr Zielen und mehr Designs.'
        ]
      }
    ],
    faq: [
      {
        question: 'Ist SkillQuest eine Pomodoro-App?',
        answer:
          'Ja. SkillQuest unterstützt Pomodoro und weitere Fokusmodi wie 52-17, Deep Work, Flowtime, Bis Uhrzeit und EMOM. Alle sind kostenlos.'
      },
      {
        question: 'Werden Timer mit Fähigkeiten verknüpft?',
        answer:
          'Ja. Abgeschlossene Sitzungen werden mit der ausgewählten Fähigkeit verknüpft, sodass XP, Statistiken und Fortschritt sichtbar werden.'
      },
      {
        question: 'Kann ich eigene Timer-Dauern nutzen?',
        answer:
          'Ja. Mit Flowtime legst du deine eigene Dauer fest, und das ist kostenlos.'
      }
    ]
  },
  family: {
    ...pages.en.family, eyebrow: 'Familie',
    title: 'Hilf Kindern beim Üben mit Struktur, Zielen und sichtbarem Fortschritt',
    metaTitle: 'Familien-App für Eltern | Timer, Ziele und Kinderstatistiken | SkillQuest',
    metaDescription:
      'Mit dem Familienabo von SkillQuest können Eltern Timer für Kinder starten, Kinderstatistiken ansehen, Wochenziele setzen und Ermutigungen senden.',
    summary:
      'Das Familienabo gibt Eltern Orientierung, ohne den Fortschritt des Kindes zu übernehmen. Timer, Ziele, XP und Ermutigungen machen Übungszeit konkret.',
    cardSummary:
      'Mit dem Familienabo können Eltern Timer starten, Kinderstatistiken ansehen, Ziele setzen und Ermutigungen senden.',
    primaryCta: 'Familienabo ansehen',
    secondaryCta: 'App herunterladen',
    sections: [
      {
        title: 'Sieh, was dein Kind geübt hat',
        body:
          'Mit dem Familienabo sehen Eltern, welche Sitzungen abgeschlossen wurden und wie sich der Fortschritt pro Fähigkeit entwickelt.',
        bullets: [
          'Die letzten Aktivitäten deines Kindes ansehen.',
          'Kinderstatistiken für Sitzungen, Minuten und XP prüfen.',
          'Fortschritt pro Fähigkeit besprechen.',
          'Private Familiengruppe mit Elternrollen.'
        ]
      },
      {
        title: 'Timer für Kinder starten',
        body:
          'Mit dem Familienabo können Eltern und Eigentümer einen Timer für ein Kind starten. Die Sitzung wird dem Kind zugeordnet, sodass der Fortschritt dort sichtbar bleibt.',
        bullets: [
          'Wähle ein Kind aus deiner Familiengruppe und eine Fähigkeit.',
          'Starte Übungszeit, wenn ein klares Ziel gebraucht wird.',
          'Verknüpfe Fokusminuten mit XP und Fortschritt.',
          'Der Timer läuft auf deinem eigenen Handy, und die Zeit zählt für dein Kind.'
        ]
      },
      {
        title: 'Gemeinsam auf Ziele hinarbeiten',
        body:
          'Mit dem Familienabo setzt du Wochenziele und sendest Ermutigungen, damit Begleitung nicht nur aus Kontrolle besteht.',
        bullets: [
          'Setze Ziele in Minuten oder Sitzungen.',
          'Sende eine Ermutigung, vereinbare eine Belohnung oder erstelle einen Übungsplan.',
          'Sieh dir für jedes Kind einen Wochenbericht an und erhalte nach dem Üben eine Nachricht, wenn du sie einschaltest.',
          'Das Familienabo kostet 6,99 € pro Monat oder 69,99 € pro Jahr, mit Premium für bis zu 6 Mitglieder.'
        ]
      }
    ],
    faq: [
      {
        question: 'Können Eltern Timer für Kinder starten?',
        answer:
          'Ja. Mit dem Familienabo können Eltern und Eigentümer Timer für die Kinder in ihrer Familiengruppe starten.'
      },
      {
        question: 'Kann ich den Fortschritt meines Kindes sehen?',
        answer:
          'Ja. In einer kostenlosen Familiengruppe siehst du, wie lange dein Kind in den letzten 7 Tagen geübt hat. Mit dem Familienabo kommen vollständige Statistiken dazu: Sitzungen, Minuten, XP, eine Aufschlüsselung nach Fähigkeiten und die letzten Aktivitäten.'
      },
      {
        question: 'Ist Familie in Premium enthalten?',
        answer:
          'Nein. Familie ist ein eigenes Abo für bis zu 6 Mitglieder, und alle bekommen Premium. Eltern können außerdem einen Timer für ein Kind starten, vollständige Statistiken und einen Wochenbericht sehen, Ziele setzen und Ermutigungen senden.'
      },
      {
        question: 'Ist SkillQuest für junge Kinder gedacht?',
        answer:
          'SkillQuest ist für Erwachsene und Kinder. Unter dem Einwilligungsalter deines Landes (13 bis 16 Jahre) braucht ein Kind für ein Konto die Erlaubnis eines Elternteils. Mit dem Familienabo kann ein Elternteil auch einen Timer für das Kind starten.'
      }
    ]
  },
  'skill-tracker': {
    ...pages.en['skill-tracker'],
    title: 'Verfolge Fähigkeiten statt nur Aufgaben',
    metaTitle: 'Skill Tracker App | XP, Levels und Übungszeit | SkillQuest',
    metaDescription:
      'SkillQuest ist ein Skill Tracker für Lernen, Sport, Musik, Lesen, Programmieren und mehr. Starte Timer und verfolge XP, Levels und Fortschritt.',
    summary:
      'SkillQuest hilft dir, Fähigkeiten aufzubauen, indem du echte Übungszeit mit Fortschritt, XP, Levels und Statistiken verbindest.',
    cardSummary:
      'Verfolge Fähigkeiten, XP, Levels, aktive Tage und Fokuszeit in einer mobilen App.',
    primaryCta: 'SkillQuest herunterladen',
    secondaryCta: 'Fokus-Timer ansehen',
    sections: [
      {
        title: 'Beginne mit der Fähigkeit, nicht mit einer allgemeinen Aufgabe',
        body:
          'SkillQuest richtet jede Sitzung auf eine Fähigkeit aus, damit Arbeit, Lernen und Hobbys als Entwicklung sichtbar werden.',
        bullets: [
          'Wähle aus mehr als 180 Fähigkeiten und füge mit einem kostenlosen Konto eine eigene hinzu.',
          'Verfolge Lernen, Sport, Musik, Lesen, Code und kreative Arbeit.',
          'Kombiniere Timer mit XP, Levels und aktiven Tagen.',
          'Sieh, welche Fähigkeiten wirklich Aufmerksamkeit bekommen.'
        ]
      },
      {
        title: 'Gamification für wiederholtes Üben',
        body:
          'XP, Levels und aktive Tage machen Fortschritt greifbar, ohne zu behaupten, dass Ergebnisse garantiert sind.',
        bullets: [
          'XP nach abgeschlossenen Sitzungen.',
          'Levels als sichtbare Meilensteine.',
          'Aktive Tage für wiederkehrende Routinen.',
          'Freunde als zusätzliche Motivation, für Erwachsene auch Herausforderungen.'
        ]
      },
      {
        title: 'Kostenlos starten, bei Bedarf upgraden',
        body:
          'Du kannst kostenlos und ohne Konto starten. Premium bringt mehr Statistiken, Ziele und Designs. Das Familienabo bringt Funktionen für Eltern.',
        bullets: [
          'Gastmodus für einen schnellen Start.',
          'Premium für mehr Statistiken, Ziele und Designs.',
          'Familie für Eltern, die ihr Kind begleiten.',
          'Mit einem kostenlosen Konto kommen Synchronisierung, aktive Tage, Freunde und Herausforderungen für Erwachsene dazu.'
        ]
      }
    ],
    faq: [
      {
        question: 'Welche Fähigkeiten kann ich verfolgen?',
        answer:
          'SkillQuest kann für Lernen, Arbeit, Fitness, Musik, Lesen, Programmieren, kreative Projekte und eigene Routinen genutzt werden.'
      },
      {
        question: 'Kann ich eigene Fähigkeiten erstellen?',
        answer:
          'Ja, mit einem Konto. Eine eigene Fähigkeit ist kostenlos, mit Premium sind es bis zu 50. Jede hat einen eigenen Namen und ein eigenes Symbol. Mehr als 180 Fähigkeiten stehen schon bereit.'
      },
      {
        question: 'Ist SkillQuest ein Habit Tracker?',
        answer:
          'SkillQuest überschneidet sich mit Habit Trackern, konzentriert sich aber stärker auf Fähigkeiten, Fokuszeit, XP, Levels und messbaren Fortschritt.'
      }
    ]
  },
  'progress-statistics': {
    ...pages.en['progress-statistics'], eyebrow: 'Fortschritt',
    title: 'Sieh deinen Fortschritt in Statistiken, XP und Zeit pro Fähigkeit',
    metaTitle: 'Fortschrittsstatistiken | Skill Tracking und XP | SkillQuest',
    metaDescription:
      'SkillQuest zeigt Statistiken nach Tag und Woche, mit Premium auch nach Monat und Jahr. Mit dem Familienabo sehen Eltern auch die Statistiken ihres Kindes.',
    summary:
      'SkillQuest macht Übungszeit messbar mit Statistiken, einer Aufschlüsselung nach Fähigkeiten, XP und Fortschritt pro Zeitraum. Mit einem kostenlosen Konto siehst du auch deine Sitzungen der letzten 30 Tage.',
    cardSummary:
      'Statistiken für Fokusminuten, Sitzungen, XP und Fähigkeiten, mit dem Familienabo auch für dein Kind.',
    primaryCta: 'SkillQuest herunterladen',
    secondaryCta: 'Abos vergleichen',
    sections: [
      {
        title: 'Verstehe, wohin deine Zeit geht',
        body:
          'Statistiken helfen dir, Muster in deiner Übungszeit und bei deinen Fähigkeiten zu sehen. Ergebnisse versprechen sie nicht.',
        bullets: [
          'Sieh Sitzungen und Minuten pro Zeitraum.',
          'Mit Premium oder Familie: Zeiträume vergleichen, Rekorde ansehen und langfristige Ziele setzen.',
          'Nutze XP und Levels als Fortschrittssignale.',
          'Sieh dir mit einem Konto deine Sitzungen der letzten 30 Tage an.'
        ]
      },
      {
        title: 'Aktive Tage zeigen regelmäßiges Üben',
        body:
          'Neben Zeit und XP zählt SkillQuest die Tage, an denen du mindestens 10 Minuten geübt hast.',
        bullets: [
          'Ein verpasster Tag nimmt deiner Gesamtzahl nichts weg.',
          'Kostenlos: Statistiken nach Tag und Woche, bis zu 30 Tage zurück. Premium: Monat, Jahr und die gesamte Zeit.',
          'Aktive Tage sind mit einem Konto kostenlos.'
        ]
      },
      {
        title: 'Kinderfortschritt mit dem Familienabo sichtbar machen',
        body:
          'Mit dem Familienabo können Eltern den Fortschritt von Kindern ansehen und Übungszeit leichter besprechen.',
        bullets: [
          'Kinderstatistiken mit Sitzungen, Minuten und XP.',
          'Die letzten Aktivitäten zeigen, wann dein Kind geübt hat.',
          'Ziele und Ermutigungen machen Begleitung konkreter.',
          'Für Familien gibt es ein eigenes Abo: Familie.'
        ]
      }
    ],
    faq: [
      {
        question: 'Welche Statistiken zeigt SkillQuest?',
        answer:
          'SkillQuest zeigt Sitzungen, Minuten, XP und deinen Fortschritt pro Fähigkeit. Statistiken nach Tag und Woche sind kostenlos, Monat und Jahr gibt es mit Premium.'
      },
      {
        question: 'Kann ich langfristige Trends sehen?',
        answer:
          'Ja, mit Premium: nach Monat, nach Jahr und über die gesamte Zeit. Tag und Woche sind kostenlos, bis zu 30 Tage zurück.'
      },
      {
        question: 'Können Eltern Kinderstatistiken ansehen?',
        answer:
          'Ja. Das Familienabo enthält Kinderstatistiken für die Eltern und den Eigentümer der Familie.'
      }
    ]
  },
  'pomodoro-timer': {
    slug: 'pomodoro-timer',
    eyebrow: 'Pomodoro-Timer',
    title: 'Ein Pomodoro-Timer, der auf deine Fähigkeiten zugeschnitten ist',
    metaTitle: 'Pomodoro-Timer-App | Lern- und Konzentrationssitzungen | SkillQuest',
    metaDescription:
      'Nutze SkillQuest als kostenlosen Pomodoro-Timer zum Lernen und Arbeiten. Jeder 25-Minuten-Sprint zählt für XP, Level und deine Fähigkeiten.',
    summary:
      'Der klassische 25/5-Pomodoro-Rhythmus ist in SkillQuest integriert, sodass jeder Sprint dir XP, Level und Fortschritte für die Fähigkeit bringt, die du gerade trainierst.',
    cardSummary:
      'Der klassische 25/5-Fokusrhythmus, verbunden mit XP, Levels und dem Fortschritt deiner Fähigkeiten.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'SkillQuest herunterladen',
    secondaryCta: 'Vergleiche Timer-Techniken',
    sections: [
      {
        title: 'Die Pomodoro-Technik – ganz ohne eigene App',
        body:
          'Bei der Pomodoro-Methode wird die Arbeit in kurze, konzentrierte Arbeitsphasen mit regelmäßigen Pausen unterteilt. SkillQuest integriert dies als eine von mehreren Timer-Techniken, sodass du neben deinem Tracker keine separate Pomodoro-App benötigst.',
        bullets: [
          '25-minütige Konzentrationssprints mit integrierten Pausen.',
          'Im kostenlosen Tarif verfügbar, kein Abonnement erforderlich.',
          'Eignet sich zum Lernen, für Arbeitsaufgaben, zum Lesen oder für jede andere Fähigkeit, die du nachverfolgst.'
        ]
      },
      {
        title: 'Jeder Sprint zählt für eine Fähigkeit',
        body:
          'Ein Pomodoro-Timer allein misst nur die Zeit. SkillQuest verknüpft jeden Sprint mit der von dir gewählten Fähigkeit, sodass aus Konzentration sichtbarer Fortschritt wird.',
        bullets: [
          'Verdiene nach jeder abgeschlossenen Pomodoro-Sitzung XP.',
          'Sieh dir in deinen Statistiken die Zeit pro Fähigkeit an.',
          'Mit einem kostenlosen Konto sammelst du auch aktive Tage.'
        ]
      },
      {
        title: 'Mehr als nur Pomodoro – wenn du mehr brauchst',
        body:
          'Manche Aufgaben erfordern längere oder flexiblere Konzentrationsphasen als 25 Minuten. SkillQuest bietet weitere Techniken, zu denen du wechseln kannst, ohne die App zu verlassen.',
        bullets: [
          'Deep Work und 52-17 für längere Sitzungen.',
          'Flowtime und Bis Uhrzeit für flexible Zeiträume.',
          'Jede Technik ist kostenlos. Mit Premium speicherst du eigene Serien, zum Beispiel 4 × 25 Minuten.'
        ]
      }
    ],
    faq: [
      {
        question: 'Ist der Pomodoro-Timer bei SkillQuest kostenlos?',
        answer:
          'Ja. Pomodoro ist kostenlos, ebenso wie XP, Levels und Statistiken nach Tag und Woche.'
      },
      {
        question: 'Kann ich die Pomodoro-Technik zum Lernen nutzen?',
        answer:
          'Ja. Wähle eine Fähigkeit fürs Lernen, zum Beispiel Mathematik, und starte einen Pomodoro-Timer. Jeder Sprint zählt für diese Fähigkeit.'
      },
      {
        question: 'Was passiert, wenn eine Pomodoro-Sitzung zu Ende ist?',
        answer:
          'Die Sitzung wird zu den Statistiken deiner Fähigkeit hinzugefügt und bringt dir XP ein, sodass sich deine Konzentrationszeit in sichtbare Fortschritte verwandelt.'
      }
    ]
  },
  'active-days': {
    ...pages.en['active-days'],
    eyebrow: 'Aktive Tage',
    title: 'Aktive Tage: Sieh, wie regelmäßig du übst',
    metaTitle: 'Aktive Tage | Sieh, wie oft du übst | SkillQuest',
    metaDescription:
      'SkillQuest zählt aktive Tage: jeden Tag mit mindestens 10 Minuten Übung. Ein verpasster Tag kostet nichts, und deine Gesamtzahl wird nie zurückgesetzt.',
    summary:
      'Ein Tag zählt als aktiver Tag, sobald du an diesem Tag insgesamt mindestens 10 Minuten übst. Deine Gesamtzahl steigt nur, also kostet dich ein verpasster Tag nichts und regelmäßiges Üben bleibt sichtbar.',
    cardSummary:
      'Tage mit mindestens 10 Minuten Übung ergeben eine Gesamtzahl, die nie zurückgesetzt wird.',
    primaryCta: 'SkillQuest herunterladen',
    secondaryCta: 'Fokus-Timer ansehen',
    sections: [
      {
        title: 'Was als aktiver Tag zählt',
        body:
          'Übe an einem Tag insgesamt mindestens 10 Minuten, mit jedem Timer und jeder Fähigkeit, dann zählt dieser Tag als aktiver Tag.',
        bullets: [
          'Jede volle Minute Übung bringt 1 XP, 10 Minuten also 10 XP.',
          'Kürzere Sitzungen am selben Tag werden zusammengezählt.',
          'Jeder Tag zählt einmal, egal wie lange du übst.'
        ]
      },
      {
        title: 'Ein verpasster Tag kostet nichts',
        body:
          'Aktive Tage müssen nicht aufeinanderfolgen. Lässt du einen Tag aus, bleibt deine Gesamtzahl genau, wo sie war.',
        bullets: [
          'Deine Gesamtzahl steigt nur und wird nie zurückgesetzt.',
          'Es gibt nichts zu schützen und nichts zu verlieren.',
          'Mach einfach weiter, wann es dir passt.'
        ]
      },
      {
        title: 'Meilensteine, die regelmäßiges Üben zeigen',
        body:
          'Über Wochen und Monate zeigen aktive Tage, wie oft du wirklich geübt hast, nicht nur wie lange.',
        bullets: [
          'Meilensteine bei 7, 30 und 100 aktiven Tagen und darüber hinaus.',
          'Manche Designs schaltest du mit einer bestimmten Zahl aktiver Tage frei.',
          'Erwachsene können einen Freund zu einer Aktive-Tage-Schlacht herausfordern.'
        ]
      }
    ],
    faq: [
      {
        question: 'Was ist ein aktiver Tag in SkillQuest?',
        answer:
          'Ein Tag, an dem du insgesamt mindestens 10 Minuten mit einem Timer übst. Jeder Tag zählt einmal für deine Gesamtzahl.'
      },
      {
        question: 'Was passiert, wenn ich einen Tag verpasse?',
        answer:
          'Nichts. Ein verpasster Tag nimmt dir nichts weg: Deine Gesamtzahl bleibt gleich und wird nie zurückgesetzt.'
      },
      {
        question: 'Sind aktive Tage kostenlos?',
        answer:
          'Ja, mit einem kostenlosen Konto. XP, Levels und Statistiken nach Tag und Woche sind ebenfalls kostenlos.'
      }
    ]
  },
  'friends-challenges': {
    slug: 'friends-challenges',
    eyebrow: 'Freunde & Herausforderungen',
    title: 'Mach den Fortschritt ein bisschen geselliger',
    metaTitle: 'Freunde & Herausforderungen | Gemeinsam dranbleiben | SkillQuest',
    metaDescription:
      'Füge Freunde hinzu, starte ein XP-Rennen oder eine Aktive-Tage-Schlacht und bestimme mit den Datenschutzeinstellungen selbst, was du teilst.',
    summary:
      'Füge Freunde hinzu, starte Herausforderungen und lass dich motivieren, wann immer du willst – mit Datenschutzeinstellungen, mit denen du selbst bestimmst, was du teilst.',
    cardSummary:
      'Freunde, Herausforderungen und ein Aktivitätsfeed – mit Datenschutzeinstellungen, die du selbst festlegst.',
    screenshot: '01-home-progress.png',
    primaryCta: 'SkillQuest herunterladen',
    secondaryCta: 'So funktionieren aktive Tage',
    sections: [
      {
        title: 'Füge Freunde hinzu und bleibt gemeinsam dran',
        body:
          'Wer seinen Fortschritt nur allein verfolgt, verliert ihn leicht aus den Augen. Mit Freunden in SkillQuest schauen Menschen mit, die du wirklich kennst, und das hilft dir dranzubleiben.',
        bullets: [
          'Du kannst innerhalb der App Freundschaftsanfragen senden und annehmen.',
          'Du kannst die Statistiken von Freunden sehen, wenn sie diese teilen.',
          'Mit einem Datenschutz-Schalter behältst du die Kontrolle über die Freigabe.'
        ]
      },
      {
        title: 'Herausforderungen, die auf ein gemeinsames Ziel hinführen',
        body:
          'Herausforderungen machen aus dem individuellen Training einen gemeinsamen Ansporn, egal ob es sich um ein XP-Rennen oder eine Aktive-Tage-Schlacht handelt.',
        bullets: [
          'Erwachsene Freunde können zusammen ein XP-Rennen oder eine Aktive-Tage-Schlacht starten.',
          'Verfolgt gemeinsam den Fortschritt bei den Herausforderungen und die letzten Aktivitäten.',
          'Schau dir an, wer vorne liegt, ohne dabei deinen eigenen Fortschritt aus den Augen zu verlieren.'
        ]
      },
      {
        title: 'Ein Aktivitätsfeed für Freunde',
        body:
          'Freunde können sehen, wenn du eine Sitzung abschließt oder ein neues Level erreichst. So wird dein Fortschritt wahrgenommen, ohne dass daraus ein öffentlicher Feed wird.',
        bullets: [
          'Abgeschlossene Sitzungen und neue Levels erscheinen automatisch.',
          'Erwachsene können das Teilen in ihren Einstellungen ausschalten. Bei allen unter 18 ist es immer ausgeschaltet.',
          'Für Freunde und akzeptierte Kontakte gedacht, nicht als öffentliche Pinnwand.'
        ]
      }
    ],
    faq: [
      {
        question: 'Brauche ich Freunde, um SkillQuest zu nutzen?',
        answer:
          'Nein, Freunde und Herausforderungen sind freiwillig, und du brauchst dafür ein Konto. Herausforderungen sind nur für Erwachsene. Wer unter 18 ist, braucht die Erlaubnis eines Elternteils, um Freunde hinzuzufügen.'
      },
      {
        question: 'Kann ich festlegen, was meine Freunde sehen?',
        answer:
          'Ja. Erwachsene legen in ihren Einstellungen fest, ob Freunde ihren Fortschritt sehen können. Bei allen unter 18 ist das Teilen immer ausgeschaltet.'
      },
      {
        question: 'Welche Arten von Herausforderungen kann ich starten?',
        answer:
          'Ein XP-Rennen um die meisten XP oder eine Aktive-Tage-Schlacht um die meisten aktiven Tage. Bei beiden treten zwei Erwachsene gegeneinander an, 1 bis 30 Tage lang.'
      }
    ]
  },
  'study-timer': {
    slug: 'study-timer',
    eyebrow: 'Lern-Timer',
    title: 'Ein Lern-Timer, der mehr als nur die Zeit misst',
    metaTitle: 'Lern-Timer-App | Lernsitzungen nach Fach verfolgen | SkillQuest',
    metaDescription:
      'Nutze SkillQuest als Lern-Timer für Prüfungen, Hausaufgaben und zum Lernen. Verfolge deine Lernzeit pro Fach mit XP, Levels und Statistiken.',
    summary:
      'Verwandle deine Lernsitzungen in sichtbare Fortschritte pro Fach – mit Fokus-Timern, XP und Statistiken, die speziell für wiederholtes Lernen entwickelt wurden und nicht nur für einen einmaligen Countdown.',
    cardSummary:
      'Lernsitzungen nach Fach geordnet, mit XP, Levels und Statistiken.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Fang an, mit SkillQuest zu lernen',
    secondaryCta: 'Fokus-Timer vergleichen',
    sections: [
      {
        title: 'Erfasse die Lernzeit pro Fach, nicht nur die Gesamtzeit',
        body:
          'Wähle für jedes Fach eine Fähigkeit, damit du genau sehen kannst, wie sich die Lernzeit aufteilt, und nicht nur eine Gesamtzahl vor Augen hast.',
        bullets: [
          'Wähle eine Fähigkeit pro Fach, zum Beispiel Mathematik, Biologie oder Geschichte.',
          'Wähle je nach Aufgabe zwischen Pomodoro, Deep Work oder Flowtime.',
          'Sieh dir die Gesamtzahlen pro Fach an und, mit einem Konto, auch deine Sitzungen der letzten 30 Tage.'
        ]
      },
      {
        title: 'Integrierte Struktur für Prüfungszeiträume',
        body:
          'Das Lernen für Prüfungen bedeutet oft, zwischen kurzen Wiederholungsrunden und längeren, intensiven Lernsitzungen hin und her zu wechseln. SkillQuest unterstützt beides, ohne dass du dafür extra etwas einrichten musst.',
        bullets: [
          'Kurze Pomodoro-Sprints für Lernkarten und eine schnelle Wiederholung.',
          'Längere Deep-Work- oder Flowtime-Sitzungen für Übungsprüfungen.',
          'Intelligente Pausen, die auf die von dir gewählte Technik abgestimmt sind.'
        ]
      },
      {
        title: 'Motivation auf lange Sicht',
        body:
          'Lernroutinen lassen sich leichter durchhalten, wenn der Fortschritt sichtbar ist und nicht nur angedeutet wird.',
        bullets: [
          'XP und Levels pro Fach machen den Fortschritt sichtbar.',
          'Mit einem kostenlosen Konto zeigen aktive Tage, wie regelmäßig du lernst.',
          'Die Statistiken zeigen, welche Fächer Aufmerksamkeit bekommen und welche nicht.'
        ]
      }
    ],
    faq: [
      {
        question: 'Kann ich die Lernzeit pro Fach nachverfolgen?',
        answer:
          'Ja. Wähle für jedes Fach eine Fähigkeit, zum Beispiel Mathematik oder Biologie, und SkillQuest erfasst Zeit, XP und Statistiken für jedes Fach separat.'
      },
      {
        question: 'Welcher Timer eignet sich am besten zum Lernen?',
        answer:
          'Pomodoro eignet sich gut für Wiederholungssprints, während Deep Work oder Flowtime eher für längere Lern- oder Übungsprüfungssitzungen geeignet sind.'
      },
      {
        question: 'Ist der Lern-Timer kostenlos?',
        answer:
          'Ja. Fähigkeiten, Pomodoro, XP und Levels sind in der kostenlosen Version enthalten.'
      }
    ]
  },
  'deep-work-flowtime': {
    slug: 'deep-work-flowtime',
    eyebrow: 'Deep Work & Flowtime',
    title: 'Längere Konzentrationsphasen für Aufgaben, die Tiefgang brauchen',
    metaTitle: 'Deep Work & Flowtime Timer | Längere Konzentrationsphasen | SkillQuest',
    metaDescription:
      'Nutze Deep Work, 52-17 und Flowtime in SkillQuest für längere, ununterbrochene Konzentrationsphasen. Kostenlos, mit eigener Dauer in Flowtime.',
    summary:
      'Wenn eine Aufgabe mehr als einen 25-minütigen Sprint erfordert, bieten dir Deep Work, 52-17 und Flowtime längere, flexible Konzentrationsblöcke, die trotzdem für XP und deinen Fortschritt zählen.',
    cardSummary:
      'Deep Work, 52-17 und Flowtime für längere, flexible Konzentrationsphasen.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'SkillQuest herunterladen',
    secondaryCta: 'Alle Timer-Techniken anzeigen',
    sections: [
      {
        title: 'Deep Work für ungestörte Konzentrationsphasen',
        body:
          'Deep Work ist für längere Arbeitsphasen konzipiert, in denen man sich ganz auf eine einzige Aufgabe konzentriert – für die Art von Arbeit, die an Wert verliert, wenn sie alle 25 Minuten unterbrochen wird.',
        bullets: [
          'Längere Konzentrationsphasen als beim Pomodoro-Prinzip, die auf eine einzige Aufgabe ausgerichtet sind.',
          'Zählt genauso für XP, Levels und Statistiken wie jede andere Sitzung.',
          'Kostenlos, wie jede andere Timer-Technik.'
        ]
      },
      {
        title: '52-17 für einen strukturierten Langzeit-Rhythmus',
        body:
          '52 Minuten konzentriertes Arbeiten, gefolgt von einer 17-minütigen Pause – das ist ein Rhythmus, der sich an natürlichen Aufmerksamkeitszyklen orientiert und sich gut für längere Arbeits- oder Lernphasen eignet.',
        bullets: [
          'Ein festes, von der Forschung inspiriertes Verhältnis von Fokus und Pause.',
          'Ideal für mehrstündige Arbeits- oder Lernsitzungen.',
          'Kostenlos, zusammen mit den anderen Timer-Techniken.'
        ]
      },
      {
        title: 'Flowtime für flexible Sitzungen in deinem eigenen Tempo',
        body:
          'Bei Flowtime wählst du selbst, wie lange du arbeitest, von 1 bis 120 Minuten. Die Sitzung zählt wie jede andere.',
        bullets: [
          'Individuelle Dauer, die du selbst festlegst, statt einer festgelegten Methode.',
          'Ideal für kreatives Arbeiten, Programmieren oder Schreibsitzungen.',
          'Je länger du konzentriert arbeitest, desto länger ist die Pause danach.'
        ]
      }
    ],
    faq: [
      {
        question: 'Was ist der Unterschied zwischen Deep Work und Flowtime?',
        answer:
          'Deep Work ist ein längerer, festgelegter Konzentrationsblock, während du bei Flowtime eine individuelle Dauer festlegen und in deinem eigenen Tempo arbeiten kannst.'
      },
      {
        question: 'Ist 52-17 dasselbe wie Pomodoro?',
        answer:
          'Nein. 52-17 sieht längere Konzentrationsphasen und Pausen vor als der klassische 25/5-Pomodoro-Rhythmus.'
      },
      {
        question: 'Sind diese Timer-Techniken kostenlos?',
        answer:
          'Ja. Deep Work, 52-17 und Flowtime sind kostenlos, auch deine eigene Dauer in Flowtime.'
      }
    ]
  },
  themes: {
    slug: 'themes',
    eyebrow: 'Designs',
    title: 'Mach SkillQuest zu deiner ganz persönlichen App',
    metaTitle: 'App-Designs & Personalisierung | Helle, dunkle und freischaltbare Designs | SkillQuest',
    metaDescription:
      'Heller Modus, Dunkelmodus, Systemmodus und Designs, die du mit deinem Fortschritt freischaltest: So sieht SkillQuest aus, wie es dir gefällt.',
    summary:
      'Mit dem Hellmodus, dem Dunkelmodus, dem Systemmodus und einer Reihe von freischaltbaren Designs kannst du SkillQuest ganz nach deinen Wünschen gestalten – einige Designs hängen sogar von deinem eigenen Fortschritt ab.',
    cardSummary:
      'Hell-, Dunkel- und Systemmodus sowie Designs, die du mit deinem Fortschritt freischaltest.',
    screenshot: '07-themes-profile.png',
    primaryCta: 'SkillQuest herunterladen',
    secondaryCta: 'Sieh dir an, wie aktive Tage funktionieren',
    sections: [
      {
        title: 'Hell-, Dunkel- und Systemmodus',
        body:
          'SkillQuest passt sich standardmäßig an die Einstellungen deines Geräts an, du kannst es aber jederzeit auf den hellen oder dunklen Modus festlegen, ganz wie du möchtest.',
        bullets: [
          'Der Systemmodus passt sich automatisch an dein Gerät an.',
          'Du kannst jederzeit manuell zwischen dem hellen und dem dunklen Modus wechseln.',
          'Jedes Design wurde nach den Material-3-Standards entwickelt, um einen einheitlichen Kontrast zu gewährleisten.'
        ]
      },
      {
        title: 'Designs, die du freischaltest – und nicht einfach nur auswählst',
        body:
          'Manche Designs sind an deinen Fortschritt gekoppelt, sodass die Personalisierung zu einer weiteren Form sichtbaren Fortschritts wird und nicht nur ein Einstellungsmenü ist.',
        bullets: [
          'Schalte durch kontinuierliche Fortschritte weitere Designs frei.',
          'Neben den kostenlosen Freischaltungen gibt es auch Premium-Designoptionen.',
          'Mit einem kostenlosen Konto schaltest du Designs mit Levels und Meilensteinen bei aktiven Tagen frei.'
        ]
      },
      {
        title: 'Personalisierung, die durchgängig bleibt',
        body:
          'Designs ändern Farbe und Stimmung, nicht den Aufbau der App. Wenn du das Design wechselst, findest du alles dort wieder, wo es vorher war.',
        bullets: [
          'Einheitliches Layout bei allen Designs.',
          'Die Farben passen sich an, ohne dass die Lesbarkeit oder der Kontrast darunter leiden.',
          'Funktioniert bei der Nachverfolgung von Fähigkeiten, Timern und Statistiken auf die gleiche Weise.'
        ]
      }
    ],
    faq: [
      {
        question: 'Unterstützt SkillQuest den Dunkelmodus?',
        answer:
          'Ja. SkillQuest unterstützt den Hellmodus, den Dunkelmodus und einen Systemmodus, der sich an die Einstellungen deines Geräts anpasst.'
      },
      {
        question: 'Wie schalte ich weitere Designs frei?',
        answer:
          'Mit einem kostenlosen Konto schaltest du manche Designs mit deinem Fortschritt frei, zum Beispiel mit Levels und aktiven Tagen. Premium bringt zusätzliche Designs.'
      },
      {
        question: 'Beeinflussen Designs die Funktionsweise der App?',
        answer:
          'Nein. Die Designs ändern lediglich das Erscheinungsbild. Die Erfassung von Fähigkeiten, Timer und Statistiken funktionieren bei allen Designs gleich.'
      }
    ]
  },
  'guest-mode': {
    slug: 'guest-mode',
    eyebrow: 'Gastmodus',
    title: 'Probier SkillQuest aus, bevor du ein Konto erstellst',
    metaTitle: 'Gastmodus | Probier SkillQuest ohne Konto aus | SkillQuest',
    metaDescription:
      'Im Gastmodus von SkillQuest übst du Fähigkeiten mit Fokus-Timern und sammelst XP auf deinem Gerät. So probierst du die App ohne Konto und ohne Risiko aus.',
    summary:
      'Im Gastmodus entfällt der Anmeldeschritt. Verfolge deine Fähigkeiten, nutze Fokus-Timer und sammle XP direkt auf deinem Gerät – und erstelle dann ein Konto, wann immer du bereit bist.',
    cardSummary:
      'Probier Fähigkeiten und Fokus-Timer erst einmal auf deinem Gerät aus, bevor du ein Konto erstellst.',
    screenshot: '01-home-progress.png',
    primaryCta: 'Als Gast starten',
    secondaryCta: 'Vergleiche Kostenlos, Premium und Familie',
    sections: [
      {
        title: 'Du brauchst kein Konto, um loszulegen',
        body:
          'Im Gastmodus öffnest du SkillQuest und übst sofort eine Fähigkeit, ohne dich vorher anzumelden.',
        bullets: [
          'Fähigkeiten, Fokus-Timer, XP und Levels funktionieren im Gastmodus.',
          'Der Fortschritt wird lokal auf deinem Gerät gespeichert.',
          'Du brauchst weder eine E-Mail-Adresse noch ein Konto, um die App auszuprobieren.'
        ]
      },
      {
        title: 'Erstelle ein Konto, wenn es Sinn macht',
        body:
          'Der Gastmodus ist ein Ausgangspunkt, keine Sackgasse. Wenn du bereit bist für Synchronisierung, Freunde oder Herausforderungen, erstelle ein Konto. Die App fragt dich dann, ob du deinen bisherigen Fortschritt hinzufügen möchtest.',
        bullets: [
          'Du entscheidest, ob du deinen bisherigen Fortschritt mitnimmst.',
          'Ermöglicht die Synchronisierung zwischen Geräten sowie Freunde und Herausforderungen.',
          'Du musst dich nicht entscheiden, bevor du die App ausprobiert hast.'
        ]
      },
      {
        title: 'Was im Gastmodus eingeschränkt bleibt',
        body:
          'Für manche Funktionen brauchst du ein Konto, zum Beispiel für Freunde, aktive Tage, zusätzliche Designs und die Synchronisierung zwischen Geräten.',
        bullets: [
          'Für Freunde und Herausforderungen brauchst du ein Konto.',
          'Für eine Familiengruppe brauchst du ein Konto. Den Timer für dein Kind und die vollständigen Statistiken gibt es nur mit dem Familienabo.',
          'Dein Fortschritt als Gast ist nur auf deinem Gerät, bis du ihn einem Konto hinzufügst.'
        ]
      }
    ],
    faq: [
      {
        question: 'Brauche ich ein Konto, um SkillQuest zu nutzen?',
        answer:
          'Nein. Im Gastmodus kannst du Fähigkeiten üben und die Fokus-Timer nutzen, ohne ein Konto anzulegen.'
      },
      {
        question: 'Was passiert mit meinem Fortschritt, wenn ich später ein Konto erstelle?',
        answer:
          'Die App fragt dich, ob du ihn zu deinem neuen Konto hinzufügen möchtest. Bestätige das innerhalb von 7 Tagen nach der Registrierung, denn danach geht es nicht mehr.'
      },
      {
        question: 'Was kann ich im Gastmodus nicht tun?',
        answer:
          'Dafür brauchst du ein Konto: Freunde, Herausforderungen, eine Familiengruppe, aktive Tage, ein Übungstagebuch, eine eigene Fähigkeit, zusätzliche Designs und deinen Fortschritt auf mehreren Geräten.'
      }
    ]
  }
};

pages.fr = {
  'focus-timer': {
    ...pages.en['focus-timer'],
    title: 'Un minuteur de concentration qui suit tes progrès',
    eyebrow: 'Minuteur de concentration',
    metaTitle: 'Minuteur de concentration | Pomodoro, Deep Work, Flowtime | SkillQuest',
    metaDescription:
      'Utilise SkillQuest comme minuteur de concentration : Pomodoro, Deep Work, 52-17, Flowtime, Jusqu’à l’heure et EMOM. Chaque session fait grimper tes XP.',
    summary:
      'Lance un minuteur pour la compétence que tu développes. SkillQuest relie tes minutes de concentration aux XP, aux niveaux, aux statistiques et à une progression visible.',
    cardSummary:
      'Pomodoro, Deep Work, Flowtime et autres modes de minuteur, reliés à une vraie progression de tes compétences.',
    primaryCta: 'Télécharger SkillQuest',
    secondaryCta: 'Comparer les formules',
    sections: [
      {
        title: 'Choisis le minuteur adapté à ta tâche',
        body:
          'SkillQuest propose plusieurs façons de se concentrer : tu as donc le choix, au-delà du rythme Pomodoro.',
        bullets: [
          'Pomodoro pour des sessions courtes d’étude ou de travail.',
          'Deep Work et 52-17 pour des blocs de concentration plus longs.',
          'Flowtime et Jusqu’à l’heure pour des sessions flexibles.',
          'EMOM pour les entraînements par intervalles et les routines actives.'
        ]
      },
      {
        title: 'Chaque minute compte pour une compétence',
        body:
          'Un minuteur n’est pas séparé de ta progression. Tu choisis d’abord une compétence, puis tu vois tes XP, tes niveaux et tes statistiques évoluer.',
        bullets: [
          'Gagne de l’XP après chaque session terminée.',
          'Suis ton temps de concentration par compétence.',
          'Vois dans les statistiques à quelles compétences tu consacres le plus de temps.',
          'Avec un compte gratuit, tu accumules aussi des jours actifs.'
        ]
      },
      {
        title: 'Toutes les techniques sont gratuites',
        body:
          'Toutes les techniques de minuteur et ta propre durée sont gratuites. Avec Premium, tu as plus de statistiques, d’objectifs et de thèmes.',
        bullets: [
          'Pomodoro, 52-17, Deep Work et Flowtime sans frais.',
          'Choisis ta propre durée avec Flowtime.',
          'Les XP, les niveaux et les statistiques par jour et par semaine sont aussi gratuits.',
          'Premium coûte 3,99 € par mois ou 39,99 € par an, avec l’historique complet, plus d’objectifs et plus de thèmes.'
        ]
      }
    ],
    faq: [
      {
        question: 'SkillQuest est-elle une application Pomodoro ?',
        answer:
          'Oui. SkillQuest prend en charge Pomodoro et d’autres modes de concentration comme 52-17, Deep Work, Flowtime, Jusqu’à l’heure et EMOM. Tous sont gratuits.'
      },
      {
        question: 'Les minuteurs sont-ils liés aux compétences ?',
        answer:
          'Oui. Les sessions terminées sont liées à la compétence choisie, ce qui rend les XP, les statistiques et la progression visibles.'
      },
      {
        question: 'Puis-je utiliser des durées personnalisées ?',
        answer:
          'Oui. Avec Flowtime, tu choisis ta propre durée, et c’est gratuit.'
      }
    ]
  },
  family: {
    ...pages.en.family,
    eyebrow: 'Famille', title: 'Aide tes enfants à s’entraîner avec un cadre clair, des objectifs et des progrès visibles',
    metaTitle: 'Abonnement familial pour parents | Minuteurs, objectifs, stats | SkillQuest',
    metaDescription:
      'Avec SkillQuest Famille, lance un minuteur pour tes enfants, vois leurs statistiques, fixe des objectifs hebdomadaires et envoie des encouragements.',
    summary:
      'L’abonnement familial donne un cadre aux parents sans prendre le contrôle de la progression de l’enfant. Minuteurs, objectifs, XP et encouragements rendent le temps de pratique concret.',
    cardSummary:
      'Avec l’abonnement familial, les parents peuvent lancer des minuteurs, consulter les statistiques de leurs enfants, fixer des objectifs et envoyer des encouragements.',
    primaryCta: 'Voir l’abonnement familial',
    secondaryCta: 'Télécharger l’app',
    sections: [
      {
        title: 'Vois ce que tes enfants pratiquent',
        body:
          'Avec l’abonnement familial, les parents peuvent voir les sessions terminées et suivre l’évolution de chaque compétence.',
        bullets: [
          'Vois leur activité récente et la répartition par compétence.',
          'Vérifie leurs statistiques : sessions, minutes et XP.',
          'Discute de la progression par compétence.',
          'Un espace familial privé avec des rôles pour les parents.'
        ]
      },
      {
        title: 'Lance des minuteurs pour tes enfants',
        body:
          'Les parents et le propriétaire de la famille peuvent lancer un minuteur pour un enfant. La session est liée à l’enfant, pour que la progression reste visible de son côté.',
        bullets: [
          'Choisis un enfant et une compétence depuis l’espace famille.',
          'Lance la session quand c’est le moment de pratiquer.',
          'Relie les minutes de concentration aux XP et à la progression.',
          'Le minuteur tourne sur ton propre téléphone, et le temps compte pour ton enfant.'
        ]
      },
      {
        title: 'Avancer ensemble vers des objectifs',
        body:
          'L’abonnement familial comprend des objectifs hebdomadaires et des encouragements, pour que l’accompagnement ne se résume pas au contrôle.',
        bullets: [
          'Fixe des objectifs en minutes ou en sessions.',
          'Envoie un encouragement, conviens d’une récompense ou crée un programme d’entraînement.',
          'Donne à ta famille une prochaine étape claire.',
          'L’abonnement familial coûte 6,99 € par mois ou 69,99 € par an, avec Premium pour 6 membres maximum.'
        ]
      }
    ],
    faq: [
      {
        question: 'Les parents peuvent-ils lancer des minuteurs pour les enfants ?',
        answer:
          'Oui. Avec l’abonnement familial, les parents et le propriétaire de la famille peuvent lancer des minuteurs pour les enfants du groupe familial.'
      },
      {
        question: 'Puis-je voir la progression de mon enfant ?',
        answer:
          'Oui. Dans un groupe familial gratuit, tu vois combien de temps ton enfant a pratiqué au cours des 7 derniers jours. L’abonnement familial ajoute les statistiques complètes : sessions, minutes, XP, répartition par compétence et activité récente.'
      },
      {
        question: 'L’abonnement familial est-il inclus dans Premium ?',
        answer:
          'Non. C’est un abonnement séparé pour 6 membres maximum, et chaque membre profite de Premium. Les parents peuvent aussi lancer un minuteur pour un enfant, voir ses statistiques complètes et un rapport hebdomadaire, fixer des objectifs et envoyer des encouragements.'
      },
      {
        question: 'SkillQuest est-il destiné aux jeunes enfants ?',
        answer:
          'SkillQuest s’adresse aux adultes et aux enfants. En dessous de l’âge du consentement numérique de ton pays (13 à 16 ans), un enfant a besoin de l’autorisation d’un parent pour avoir un compte. Avec l’abonnement familial, un parent peut aussi lancer un minuteur pour l’enfant.'
      }
    ]
  },
  'skill-tracker': {
    ...pages.en['skill-tracker'],
    title: 'Suis tes compétences, pas seulement tes tâches',
    eyebrow: 'Suivi de compétences',
    metaTitle: 'App de suivi de compétences | XP, niveaux et progression | SkillQuest',
    metaDescription:
      'SkillQuest suit tes compétences en études, sport, musique, lecture, code, création et routines. Lance des minuteurs et suis tes XP, niveaux et progrès.',
    summary:
      'SkillQuest t’aide à développer tes compétences en reliant ton vrai temps de pratique à la progression, aux XP, aux niveaux et aux statistiques.',
    cardSummary:
      'Suis tes compétences, tes XP, tes niveaux, tes jours actifs et ton temps de concentration dans une seule app mobile.',
    primaryCta: 'Télécharger SkillQuest',
    secondaryCta: 'Voir les minuteurs de concentration',
    sections: [
      {
        title: 'Pars de la compétence, pas d’une tâche générique',
        body:
          'SkillQuest rattache chaque session à une compétence, pour que travail, apprentissage et loisirs deviennent une progression visible.',
        bullets: [
          'Choisis parmi plus de 180 compétences, et ajoute une compétence personnelle avec un compte gratuit.',
          'Suis tes études, le sport, la musique, la lecture, le code et la création.',
          'Associe minuteurs, XP, niveaux et jours actifs.',
          'Vois quelles compétences reçoivent vraiment ton attention.'
        ]
      },
      {
        title: 'Gamification pour pratiquer régulièrement',
        body:
          'XP, niveaux et jours actifs rendent le progrès concret, sans promettre de résultats garantis.',
        bullets: [
          'XP après les sessions terminées.',
          'Niveaux comme jalons visibles.',
          'Jours actifs pour les routines répétées.',
          'Des amis et, pour les adultes, des défis : une motivation supplémentaire.'
        ]
      },
      {
        title: 'Commence gratuitement, passe à l’offre supérieure si besoin',
        body:
          'Le mode invité et les fonctions gratuites t’aident à démarrer. Premium ajoute des statistiques complètes, des analyses, plus d’objectifs et des thèmes supplémentaires, et l’abonnement familial ajoute des outils pour les parents.',
        bullets: [
          'Mode invité pour commencer rapidement.',
          'Premium pour plus de statistiques, d’objectifs et de thèmes.',
          'Famille pour accompagner tes enfants.',
          'Un compte gratuit pour la synchronisation, les jours actifs, les amis et, entre adultes, les défis.'
        ]
      }
    ],
    faq: [
      {
        question: 'Quelles compétences puis-je suivre ?',
        answer:
          'SkillQuest peut être utilisé pour les études, le travail, le fitness, la musique, la lecture, le code, les projets créatifs et les routines personnelles.'
      },
      {
        question: 'Puis-je créer mes propres compétences ?',
        answer:
          'Oui, avec un compte. Tu peux en créer une gratuitement, et jusqu’à 50 avec Premium. Tu as aussi le choix parmi plus de 180 compétences prêtes à l’emploi, de la lecture à la programmation.'
      },
      {
        question: 'SkillQuest est-elle une app de suivi d’habitudes ?',
        answer:
          'SkillQuest ressemble en partie aux applis de suivi d’habitudes, mais met davantage l’accent sur les compétences, le temps de concentration, les XP, les niveaux et une progression mesurable.'
      }
    ]
  },
  'progress-statistics': {
    ...pages.en['progress-statistics'],
    title: 'Vois tes progrès avec les statistiques, les XP et l’historique de tes compétences',
    eyebrow: 'Suivi de la progression',
    metaTitle: 'Statistiques de progression | Suivi de compétences et XP | SkillQuest',
    metaDescription:
      'Tes statistiques SkillQuest par jour et par semaine, et avec Premium par mois et par année. Avec Famille, les parents voient aussi celles de leur enfant.',
    summary:
      'SkillQuest rend ton temps de pratique mesurable : statistiques, répartition par compétence, XP et progrès par période. Avec un compte gratuit, tu vois aussi tes sessions des 30 derniers jours.',
    cardSummary:
      'Statistiques de tes minutes de concentration, de tes sessions, de tes XP et de tes compétences et, avec l’abonnement familial, de la progression de tes enfants.',
    primaryCta: 'Télécharger SkillQuest',
    secondaryCta: 'Comparer les formules',
    sections: [
      {
        title: 'Comprends où passe ton temps',
        body:
          'Les statistiques t’aident à repérer des tendances dans ton temps de pratique et ta concentration par compétence, sans les présenter comme un résultat garanti.',
        bullets: [
          'Consulte tes sessions et tes minutes par période.',
          'Compare tes compétences et ton activité.',
          'Utilise les XP et les niveaux comme repères de progression.',
          'Avec un compte gratuit, revois tes sessions des 30 derniers jours.'
        ]
      },
      {
        title: 'Les jours actifs montrent ta régularité',
        body:
          'En plus du temps et des XP, SkillQuest compte les jours où tu as pratiqué au moins 10 minutes.',
        bullets: [
          'Un jour manqué n’enlève rien à ton total.',
          'Statistiques gratuites par jour et par semaine, et avec Premium par mois et par année.',
          'Les jours actifs sont gratuits avec un compte.'
        ]
      },
      {
        title: 'Rendre visible la progression des enfants avec l’abonnement familial',
        body:
          'Avec l’abonnement familial, les parents peuvent consulter la progression des enfants et faciliter la discussion autour du temps de pratique.',
        bullets: [
          'Statistiques enfant avec sessions, minutes et XP.',
          'Activité récente et répartition par compétence.',
          'Objectifs et encouragements rendent l’accompagnement plus concret.',
          'Famille est un abonnement séparé, pour toute la famille.'
        ]
      }
    ],
    faq: [
      {
        question: 'Quelles statistiques SkillQuest affiche-t-elle ?',
        answer:
          'SkillQuest affiche tes sessions, tes minutes, la répartition par compétence et tes progrès par période. Tu vois aussi tes XP et tes niveaux.'
      },
      {
        question: 'Puis-je voir des tendances à long terme ?',
        answer:
          'Oui, avec Premium : par mois, par année et depuis le début. Par jour et par semaine, jusqu’à 30 jours en arrière, c’est gratuit.'
      },
      {
        question: 'Les parents peuvent-ils voir les statistiques des enfants ?',
        answer:
          'Oui. L’abonnement familial inclut les statistiques des enfants pour les parents et le propriétaire de la famille.'
      }
    ]
  },
  'pomodoro-timer': {
    slug: 'pomodoro-timer',
    eyebrow: 'Minuteur Pomodoro',
    title: 'Un minuteur Pomodoro adapté à tes compétences',
    metaTitle: 'Appli Pomodoro | Séances d\'étude et de concentration | SkillQuest',
    metaDescription:
      'Minuteur Pomodoro gratuit pour étudier et travailler en toute concentration. Chaque sprint de 25 minutes te rapporte des XP pour la compétence choisie.',
    summary:
      'Le rythme Pomodoro classique 25/5, intégré à SkillQuest : chaque sprint compte pour les XP, les niveaux et la progression de la compétence que tu pratiques.',
    cardSummary:
      'Le rythme Pomodoro classique 25/5, lié aux XP, aux niveaux et à la progression des compétences.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Télécharger SkillQuest',
    secondaryCta: 'Comparer les techniques de minuteur',
    sections: [
      {
        title: 'La technique Pomodoro, sans avoir besoin d\'une appli spécifique',
        body:
          'La méthode Pomodoro divise le travail en courtes sessions de concentration ponctuées de pauses régulières. SkillQuest intègre cette méthode parmi plusieurs autres techniques de minuteur ; tu n\'as donc pas besoin d\'une application Pomodoro distincte en plus de ton outil de suivi.',
        bullets: [
          'Des sprints de concentration de 25 minutes avec des pauses intégrées.',
          'Disponible dans la formule gratuite, sans abonnement.',
          'Cela fonctionne pour les études, le travail, la lecture ou n\'importe quelle compétence que tu suis.',
        ]
      },
      {
        title: 'Chaque sprint compte pour une compétence',
        body:
          'Un minuteur Pomodoro, à lui seul, ne fait que mesurer le temps. SkillQuest associe chaque sprint à la compétence que tu as choisie, ce qui te permet de transformer ta concentration en progrès visibles.',
        bullets: [
          'Gagne des XP après chaque session Pomodoro terminée.',
          'Vois ton temps par compétence dans tes statistiques.',
          'Avec un compte gratuit, tu accumules aussi des jours actifs.',
        ]
      },
      {
        title: 'Au-delà de la méthode Pomodoro, quand tu as besoin de plus',
        body:
          'Certaines tâches nécessitent des sessions de concentration plus longues ou plus flexibles que 25 minutes. SkillQuest propose d\'autres techniques auxquelles tu peux passer sans quitter l\'appli.',
        bullets: [
          '« Deep Work » et « 52-17 » pour les sessions plus longues.',
          '« Flowtime » et « Jusqu’à l’heure » pour des durées flexibles.',
          'Toutes les techniques sont gratuites. Avec Premium, tu peux enregistrer des séries personnalisées, comme 4 × 25 minutes.',
        ]
      },
    ],
    faq: [
      {
        question: 'Le minuteur Pomodoro est-il gratuit dans SkillQuest ?',
        answer:
          'Oui. Pomodoro est gratuit, tout comme les XP, les niveaux et les statistiques par jour et par semaine.'
      },
      {
        question: 'Est-ce que je peux utiliser la méthode Pomodoro pour étudier ?',
        answer:
          'Oui. Choisis une compétence d’étude, comme les mathématiques, et lance un minuteur Pomodoro. Chaque sprint compte pour cette compétence.'
      },
      {
        question: 'Que se passe-t-il une fois qu\'une session Pomodoro est terminée ?',
        answer:
          'Cette séance est prise en compte dans tes statistiques de compétence et te rapporte des XP ; ainsi, le temps que tu consacres à te concentrer se traduit par des progrès visibles.'
      },
    ]
  },
  'active-days': {
    ...pages.en['active-days'],
    eyebrow: 'Jours actifs',
    title: 'Jours actifs : vois à quel point tu pratiques régulièrement',
    metaTitle: 'Jours actifs | Vois à quelle fréquence tu pratiques | SkillQuest',
    metaDescription:
      'SkillQuest compte les jours actifs : chaque jour avec au moins 10 minutes de pratique. Un jour manqué ne coûte rien et ton total ne revient jamais à zéro.',
    summary:
      'Une journée compte comme jour actif dès que tu pratiques au moins 10 minutes au total ce jour-là. Ton total ne fait qu’augmenter : un jour manqué ne te coûte rien et ta régularité reste visible.',
    cardSummary:
      'Les jours avec au moins 10 minutes de pratique s’additionnent dans un total qui ne revient jamais à zéro.',
    primaryCta: 'Télécharger SkillQuest',
    secondaryCta: 'Voir les minuteurs de concentration',
    sections: [
      {
        title: 'Ce qui compte comme jour actif',
        body:
          'Pratique au moins 10 minutes au total dans la journée, avec n’importe quel minuteur et n’importe quelle compétence, et ce jour compte comme jour actif.',
        bullets: [
          'Chaque minute complète de pratique rapporte 1 XP : 10 minutes rapportent donc 10 XP.',
          'Les sessions plus courtes d’une même journée s’additionnent.',
          'Chaque jour compte une fois, quelle que soit la durée de ta pratique.'
        ]
      },
      {
        title: 'Un jour manqué ne coûte rien',
        body:
          'Les jours actifs n’ont pas besoin de se suivre. Si tu sautes un jour, ton total reste exactement où il était.',
        bullets: [
          'Ton total ne fait qu’augmenter et ne revient jamais à zéro.',
          'Il n’y a rien à protéger et rien à perdre.',
          'Reprends quand ça te convient.'
        ]
      },
      {
        title: 'Des étapes qui montrent ta régularité',
        body:
          'Au fil des semaines et des mois, les jours actifs montrent à quelle fréquence tu as vraiment pratiqué, pas seulement combien de temps.',
        bullets: [
          'Des étapes à 7, 30 et 100 jours actifs, et au-delà.',
          'Certains thèmes se débloquent quand tu atteins un certain nombre de jours actifs.',
          'Les adultes peuvent défier un ami dans une Bataille des jours actifs.'
        ]
      }
    ],
    faq: [
      {
        question: 'Qu’est-ce qu’un jour actif dans SkillQuest ?',
        answer:
          'Un jour où tu pratiques au moins 10 minutes au total avec un minuteur. Chaque jour compte une fois dans ton total.'
      },
      {
        question: 'Que se passe-t-il si je manque un jour ?',
        answer:
          'Rien. Un jour manqué ne t’enlève rien : ton total reste le même et ne revient jamais à zéro.'
      },
      {
        question: 'Les jours actifs sont-ils gratuits ?',
        answer:
          'Oui, avec un compte gratuit. Les XP, les niveaux et les statistiques par jour et par semaine sont aussi gratuits.'
      }
    ]
  },
  'friends-challenges': {
    slug: 'friends-challenges',
    eyebrow: 'Amis et défis',
    title: 'Rends la progression un peu plus conviviale',
    metaTitle: 'Amis et défis | Garde la motivation pour tes compétences | SkillQuest',
    metaDescription:
      'Ajoute des amis, lance des défis (Course XP, Bataille des jours actifs) et décide toi-même si tu partages tes progrès avec tes amis.',
    summary:
      'Ajoute des amis, lance des défis et trouve de la motivation quand tu en as envie. C’est toi qui décides si tes amis voient tes progrès.',
    cardSummary:
      'Des amis, des défis et un fil d\'activité, avec des paramètres de confidentialité que tu gères toi-même.',
    screenshot: '01-home-progress.png',
    primaryCta: 'Télécharger SkillQuest',
    secondaryCta: 'Comment fonctionnent les jours actifs',
    sections: [
      {
        title: 'Ajoute des amis pour te motiver vraiment',
        body:
          'Quand on s’entraîne en solo, on a vite tendance à perdre sa motivation. En ajoutant des amis sur SkillQuest, tu profites de l’élan que te donnent les personnes que tu connais vraiment.',
        bullets: [
          'Envoie et accepte des demandes d\'amis directement depuis l\'appli.',
          'Consulte les statistiques d’un ami quand il les partage.',
          'Un bouton de confidentialité te permet de contrôler le partage de tes données.',
        ]
      },
      {
        title: 'Des défis qui nous rapprochent d\'un objectif commun',
        body:
          'Les défis transforment la pratique individuelle en un effort collectif, qu\'il s\'agisse d\'une Course XP ou d\'une Bataille des jours actifs.',
        bullets: [
          'Des amis adultes peuvent lancer ensemble une Course XP ou une Bataille des jours actifs.',
          'Suis la progression du défi et les dernières activités avec tes amis.',
          'Découvre qui est en tête sans perdre de vue tes propres progrès.',
        ]
      },
      {
        title: 'Un fil d’activité pour tes amis',
        body:
          'Tes amis peuvent voir quand tu termines une session ou que tu passes au niveau suivant. Ainsi, tes progrès ne passent pas inaperçus, sans pour autant devenir publics.',
        bullets: [
          'Tes sessions terminées et tes nouveaux niveaux s’affichent automatiquement.',
          'Les adultes peuvent désactiver le partage dans leurs paramètres. Avant 18 ans, il est toujours désactivé.',
          'Conçu pour tes amis et tes contacts approuvés, pas pour un mur public.',
        ]
      },
    ],
    faq: [
      {
        question: 'Est-ce que j\'ai besoin d\'amis pour utiliser SkillQuest ?',
        answer:
          'Non, les amis et les défis sont facultatifs, et il faut un compte pour en profiter. Les défis sont réservés aux adultes. Avant 18 ans, il faut l’autorisation d’un parent pour ajouter des amis.'
      },
      {
        question: 'Est-ce que je peux choisir ce que mes amis voient ?',
        answer:
          'Oui. Les adultes choisissent dans leurs paramètres si leurs amis peuvent voir leurs progrès. Pour les moins de 18 ans, le partage est toujours désactivé.'
      },
      {
        question: 'Quels types de défis je peux lancer ?',
        answer:
          'Une Course XP pour gagner le plus d’XP, ou une Bataille des jours actifs pour cumuler le plus de jours actifs. Chaque défi se joue entre deux adultes et dure de 1 à 30 jours.'
      },
    ]
  },
  'study-timer': {
    slug: 'study-timer',
    eyebrow: 'Minuteur d\'étude',
    title: 'Un minuteur d’étude qui fait bien plus que mesurer le temps',
    metaTitle: 'Minuteur d\'étude | Suis tes sessions d\'étude par matière | SkillQuest',
    metaDescription:
      'Utilise SkillQuest comme minuteur d’étude pour tes examens, devoirs et révisions. Suis ton temps d’étude par matière avec XP, niveaux et statistiques.',
    summary:
      'Transforme tes sessions d\'étude en progrès visibles par matière, grâce à des minuteurs de concentration, des points d\'expérience (XP) et des statistiques conçues pour un apprentissage régulier, et pas seulement pour un simple compte à rebours.',
    cardSummary:
      'Suivi des sessions d\'étude par matière, avec les XP, les niveaux et les statistiques.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Commencer à étudier avec SkillQuest',
    secondaryCta: 'Comparer les minuteurs de concentration',
    sections: [
      {
        title: 'Suis le temps d\'étude par matière, pas seulement le temps total',
        body:
          'Choisis une compétence par matière, pour que tu puisses voir exactement comment se répartit ton temps d\'étude, et pas seulement un chiffre global.',
        bullets: [
          'Choisis une compétence par matière, comme les mathématiques, la biologie ou l’histoire.',
          'Choisis entre « Pomodoro », « Deep Work » ou « Flowtime » selon la tâche à accomplir.',
          'Consulte les totaux par matière et, avec un compte, tes sessions des 30 derniers jours.',
        ]
      },
      {
        title: 'Structure intégrée pour les périodes d\'examens',
        body:
          'Pour réviser ses examens, on alterne souvent entre de courtes sessions de révision rapide et des sessions plus longues et plus approfondies. SkillQuest prend en charge les deux sans configuration supplémentaire.',
        bullets: [
          'De courtes sessions Pomodoro pour les fiches de révision et une révision rapide.',
          'Des sessions plus longues de « Deep Work » ou de « Flowtime » pour faire des examens blancs.',
          'Des pauses intelligentes adaptées à la technique que tu choisis.',
        ]
      },
      {
        title: 'La motivation pour tenir sur la durée',
        body:
          'Il est plus facile de garder ses habitudes d’étude quand on voit clairement ses progrès, au lieu de devoir les deviner.',
        bullets: [
          'Les XP et les niveaux par matière te permettent de suivre tes progrès.',
          'Avec un compte gratuit, les jours actifs montrent si tu étudies régulièrement.',
          'Les statistiques montrent quelles matières tu travailles le plus et lesquelles tu délaisses.',
        ]
      },
    ],
    faq: [
      {
        question: 'Est-ce que je peux suivre le temps d\'étude par matière ?',
        answer:
          'Oui. Choisis une compétence pour chaque matière, comme les mathématiques ou la biologie, et SkillQuest enregistre le temps, les XP et les statistiques séparément pour chacune d\'entre elles.'
      },
      {
        question: 'Quel minuteur est le mieux adapté pour étudier ?',
        answer:
          'La méthode Pomodoro marche bien pour les sessions de révision rapides, tandis que le « Deep Work » ou le « Flowtime » conviennent mieux aux sessions d\'étude plus longues ou aux examens blancs.'
      },
      {
        question: 'Le minuteur d\'étude est-il gratuit ?',
        answer:
          'Oui. Le suivi des compétences, la méthode Pomodoro, les XP et les niveaux sont disponibles dans la version gratuite.'
      },
    ]
  },
  'deep-work-flowtime': {
    slug: 'deep-work-flowtime',
    eyebrow: 'Deep Work & Flowtime',
    title: 'Des sessions de concentration plus longues pour les tâches qui demandent de la profondeur',
    metaTitle: 'Minuteur Deep Work et Flowtime | Concentration longue | SkillQuest',
    metaDescription:
      'Deep Work, 52-17 et Flowtime dans SkillQuest : des sessions de concentration longues et sans interruption. Gratuit, avec ta propre durée dans Flowtime.',
    summary:
      'Quand une tâche nécessite un sprint de plus de 25 minutes, les modes « Deep Work », « 52-17 » et « Flowtime » te permettent de bénéficier de plages de concentration plus longues et flexibles, qui comptent quand même pour tes XP et ta progression.',
    cardSummary:
      'Deep Work, 52-17 et Flowtime pour des séances de concentration plus longues et flexibles.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Télécharger SkillQuest',
    secondaryCta: 'Voir toutes les techniques de minuteur',
    sections: [
      {
        title: 'Le « Deep Work » pour des sessions de concentration sans interruption',
        body:
          'Deep Work est conçu pour des sessions de travail prolongées et consacrées à une seule tâche, pour le genre de travail qui perd de sa valeur s\'il est interrompu toutes les 25 minutes.',
        bullets: [
          'Des sessions de concentration plus longues que celles de la méthode Pomodoro, consacrées à une seule tâche.',
          'Ça compte pour les XP, les niveaux et les statistiques, comme n\'importe quelle autre session.',
          'Gratuit, comme toutes les autres techniques de minuteur.',
        ]
      },
      {
        title: '52-17 pour un rythme structuré à longue durée',
        body:
          '52 minutes de concentration suivies d\'une pause de 17 minutes, c\'est un rythme qui s\'appuie sur les cycles naturels d\'attention, ce qui est pratique pour les longues sessions de travail ou d\'étude.',
        bullets: [
          'Un rapport « concentration/détente » fixe, inspiré de la recherche.',
          'Idéal pour les sessions de travail ou d\'étude de plusieurs heures.',
          'Gratuit, avec les autres techniques de minuteur.',
        ]
      },
      {
        title: 'Flowtime pour des séances flexibles, à ton rythme',
        body:
          'Avec Flowtime, tu choisis combien de temps tu travailles, de 1 à 120 minutes. La session compte comme toutes les autres.',
        bullets: [
          'Une durée personnalisée, que tu définis toi-même, plutôt qu\'une technique fixe.',
          'Idéal pour le travail créatif, le codage ou les séances d\'écriture.',
          'La durée des pauses intelligentes s\'adapte à la durée de ta concentration.',
        ]
      },
    ],
    faq: [
      {
        question: 'Quelle est la différence entre le « Deep Work » et le « Flowtime » ?',
        answer:
          'Le « Deep Work » est une session de concentration plus longue et à durée fixe, tandis que le « Flowtime » te permet de définir une durée personnalisée et de travailler à ton rythme.'
      },
      {
        question: 'Est-ce que la méthode 52-17, c\'est la même chose que la méthode Pomodoro ?',
        answer:
          'Non. 52-17 propose des périodes de concentration et des pauses plus longues que le rythme Pomodoro classique 25/5.'
      },
      {
        question: 'Ces techniques de minuteur sont-elles gratuites ?',
        answer:
          'Oui. Deep Work, 52-17 et Flowtime sont gratuits, y compris ta propre durée dans Flowtime.'
      },
    ]
  },
  themes: {
    slug: 'themes',
    eyebrow: 'Thèmes',
    title: 'Fais de SkillQuest une appli à ton image',
    metaTitle: 'Thèmes et personnalisation | Clair, sombre et à débloquer | SkillQuest',
    metaDescription:
      'Modes clair, sombre et système, plus des thèmes à débloquer selon ta progression : SkillQuest prend l’apparence que tu veux.',
    summary:
      'Le mode clair, le mode sombre, le mode système et toute une série de thèmes à débloquer te permettent de personnaliser l\'apparence et l\'ambiance de SkillQuest comme tu le souhaites, certains thèmes étant même liés à ta propre progression.',
    cardSummary:
      'Mode clair, mode sombre et mode système, ainsi que des thèmes que tu débloques au fur et à mesure de ta progression.',
    screenshot: '07-themes-profile.png',
    primaryCta: 'Télécharger SkillQuest',
    secondaryCta: 'Découvrir comment fonctionnent les jours actifs',
    sections: [
      {
        title: 'Mode clair, mode sombre et mode système',
        body:
          'SkillQuest s\'adapte par défaut à ton appareil, mais tu peux le verrouiller en mode clair ou sombre quand tu veux.',
        bullets: [
          'Le mode système s\'adapte automatiquement à ton appareil.',
          'Tu peux passer manuellement du mode clair au mode sombre à tout moment.',
          'Chaque thème est conçu selon les normes de Material 3 pour garantir un contraste homogène.',
        ]
      },
      {
        title: 'Des thèmes à débloquer, pas seulement à choisir',
        body:
          'Certains thèmes sont liés à ta progression, ce qui fait de la personnalisation une autre forme de progression visible, et pas seulement un menu de paramètres.',
        bullets: [
          'Débloque des thèmes supplémentaires en progressant régulièrement.',
          'Les déblocages gratuits coexistent avec les options de thèmes Premium.',
          'Avec un compte gratuit, des thèmes se débloquent au fil de tes niveaux et de tes jours actifs.',
        ]
      },
      {
        title: 'Une personnalisation qui reste cohérente',
        body:
          'Les thèmes changent la couleur et l’ambiance, mais pas la structure de l’appli : changer de thème ne t’oblige jamais à réapprendre où se trouvent tes fonctions.',
        bullets: [
          'Une mise en page homogène pour tous les thèmes.',
          'Les couleurs s\'adaptent sans nuire à la lisibilité ni au contraste.',
          'Le fonctionnement reste le même pour le suivi des compétences, les minuteurs et les statistiques.',
        ]
      },
    ],
    faq: [
      {
        question: 'Est-ce que SkillQuest prend en charge le mode sombre ?',
        answer:
          'Oui. SkillQuest prend en charge le mode clair, le mode sombre et un mode système qui s\'adapte à ton appareil.'
      },
      {
        question: 'Comment faire pour débloquer d\'autres thèmes ?',
        answer:
          'Avec un compte gratuit, tu débloques certains thèmes en progressant, par exemple quand tu montes de niveau ou que tu cumules des jours actifs. Premium ajoute des thèmes supplémentaires.'
      },
      {
        question: 'Est-ce que les thèmes modifient le fonctionnement de l\'appli ?',
        answer:
          'Non. Les thèmes ne changent que l\'apparence. Le suivi des compétences, les minuteurs et les statistiques fonctionnent de la même manière quel que soit le thème.'
      },
    ]
  },
  'guest-mode': {
    slug: 'guest-mode',
    eyebrow: 'Mode invité',
    title: 'Essaie SkillQuest avant de créer un compte',
    metaTitle: 'Mode invité | Essaie SkillQuest sans compte | SkillQuest',
    metaDescription:
      'Avec le mode invité de SkillQuest, suis tes compétences, lance des minuteurs de concentration et gagne des XP en local avant de créer un compte.',
    summary:
      'Le mode invité t\'épargne l\'inscription. Suis tes compétences, lance des minuteurs de concentration et gagne des XP directement sur ton appareil, puis crée un compte quand tu voudras.',
    cardSummary:
      'Essaie le suivi des compétences et les minuteurs de concentration en local, avant de créer un compte.',
    screenshot: '01-home-progress.png',
    primaryCta: 'Commencer en tant qu\'invité',
    secondaryCta: 'Comparer les formules Gratuit, Premium et Famille',
    sections: [
      {
        title: 'Pas besoin de compte pour commencer',
        body:
          'Le mode invité te permet d\'ouvrir SkillQuest et de commencer tout de suite à suivre une compétence, sans avoir à t\'inscrire au préalable.',
        bullets: [
          'Le suivi des compétences, les minuteurs de concentration, les XP et les niveaux fonctionnent en mode invité.',
          'Ta progression est enregistrée localement sur ton appareil.',
          'Pas besoin d\'adresse e-mail ni de compte pour essayer l\'appli.',
        ]
      },
      {
        title: 'Crée un compte quand ça te semble utile',
        body:
          'Le mode invité, c\'est un point de départ, pas une impasse. Quand tu veux synchroniser tes appareils, ajouter des amis ou lancer des défis, crée un compte. L’appli te demande alors si tu veux y ajouter ta progression en mode invité.',
        bullets: [
          'Tu décides si ta progression en mode invité est ajoutée à ton compte.',
          'Active la synchronisation entre tes appareils et débloque les amis et les défis.',
          'Pas besoin de te décider avant d\'avoir testé l\'appli.',
        ]
      },
      {
        title: 'Ce qui reste limité en mode invité',
        body:
          'Certaines fonctionnalités nécessitent un compte, comme les amis, les jours actifs, les thèmes à débloquer et la synchronisation entre appareils.',
        bullets: [
          'Pour accéder aux amis et aux défis, il faut un compte.',
          'Pour un groupe familial, il faut un compte. Pour lancer un minuteur pour ton enfant et voir ses statistiques complètes, il faut aussi l’abonnement familial.',
          'Ta progression en mode invité reste uniquement sur ton appareil tant que tu ne l’as pas ajoutée à un compte.',
        ]
      },
    ],
    faq: [
      {
        question: 'Est-ce que j\'ai besoin d\'un compte pour utiliser SkillQuest ?',
        answer:
          'Non. Le mode invité te permet d\'utiliser les fonctionnalités principales de suivi des compétences et les minuteurs de concentration sans avoir à créer de compte.'
      },
      {
        question: 'Qu\'est-ce qui va se passer avec ma progression si je crée un compte plus tard ?',
        answer:
          'L’appli te demande si tu veux l’ajouter à ton nouveau compte. Dis oui dans les 7 jours après ton inscription : ensuite, ce n’est plus possible.'
      },
      {
        question: 'Qu\'est-ce que je ne peux pas faire en mode invité ?',
        answer:
          'Il te faut un compte pour les amis, les défis, un groupe familial, les jours actifs, un journal de pratique, une compétence personnelle, les thèmes à débloquer et pour voir ta progression sur plusieurs appareils.'
      },
    ]
  },
};

pages.es = {
  'focus-timer': {
    ...pages.en['focus-timer'], eyebrow: 'Temporizador de concentración',
    title: 'Un temporizador de concentración que registra tu progreso',
    metaTitle: 'App temporizador de concentración | Pomodoro, Deep Work y Flowtime | SkillQuest',
    metaDescription:
      'Usa SkillQuest como temporizador de concentración con Pomodoro, Deep Work, 52-17, Flowtime, Hasta la hora y EMOM. Cada sesión cuenta para XP, niveles y progreso.',
    summary:
      'Inicia un temporizador para la habilidad que estás desarrollando. SkillQuest conecta los minutos de concentración con XP, niveles, estadísticas y crecimiento visible.',
    cardSummary:
      'Pomodoro, Deep Work, Flowtime y otros modos de temporizador conectados con el progreso real de tus habilidades.',
    primaryCta: 'Descargar SkillQuest',
    secondaryCta: 'Comparar planes',
    sections: [
      {
        title: 'Elige el temporizador que encaja con tu tarea',
        body:
          'SkillQuest incluye varias formas de concentrarte, para que no dependas de un único flujo Pomodoro.',
        bullets: [
          'Pomodoro para sesiones cortas de estudio y trabajo.',
          'Deep Work y 52-17 para bloques de concentración más largos.',
          'Flowtime y Hasta la hora para sesiones flexibles.',
          'EMOM para entrenamientos por intervalos y rutinas activas.'
        ]
      },
      {
        title: 'Cada minuto cuenta para una habilidad',
        body:
          'El temporizador no va separado del progreso. Primero eliges una habilidad y después ves crecer tus XP, tus niveles y tus estadísticas.',
        bullets: [
          'Gana XP después de sesiones completadas.',
          'Consulta en las estadísticas cuánto tiempo dedicas a cada habilidad.',
          'Usa descansos inteligentes en las técnicas que los admiten.',
          'Con una cuenta gratuita, también sumas días activos.'
        ]
      },
      {
        title: 'Todas las técnicas son gratis',
        body:
          'Todas las técnicas de temporizador y la opción de elegir tu propia duración son gratis. Premium añade más estadísticas, más objetivos y más temas.',
        bullets: [
          'Pomodoro, 52-17, Deep Work y Flowtime sin coste.',
          'Elige tu propia duración con Flowtime.',
          'Los XP, los niveles y las estadísticas por día y semana también son gratis.',
          'Premium cuesta 3,99 € al mes o 39,99 € al año, con el historial completo, más objetivos y más temas.'
        ]
      }
    ],
    faq: [
      {
        question: '¿SkillQuest es una app Pomodoro?',
        answer:
          'Sí. SkillQuest incluye Pomodoro y otros modos de concentración como 52-17, Deep Work, Flowtime, Hasta la hora y EMOM. Todos son gratis.'
      },
      {
        question: '¿Los temporizadores se conectan con habilidades?',
        answer:
          'Sí. Las sesiones completadas se vinculan con la habilidad elegida, haciendo visibles XP, estadísticas y progreso.'
      },
      {
        question: '¿Puedo usar duraciones personalizadas?',
        answer:
          'Sí. Con Flowtime eliges tu propia duración, y es gratis.'
      }
    ]
  },
  family: {
    ...pages.en.family, eyebrow: 'Familia',
    title: 'Ayuda a los niños a practicar con estructura, objetivos y progreso visible',
    metaTitle: 'App familiar para padres | Temporizadores, objetivos y estadísticas | SkillQuest',
    metaDescription:
      'Con SkillQuest Familia, los padres pueden iniciar temporizadores para niños, ver sus estadísticas, fijar objetivos semanales y enviar mensajes de ánimo.',
    summary:
      'Familia da estructura a los padres sin tomar el control del progreso del niño. Temporizadores, objetivos, XP y mensajes de ánimo hacen concreto el tiempo de práctica.',
    cardSummary:
      'Con la suscripción familiar, los padres pueden iniciar temporizadores, ver las estadísticas de sus hijos, fijar objetivos y enviar mensajes de ánimo.',
    primaryCta: 'Ver Familia',
    secondaryCta: 'Descargar la app',
    sections: [
      {
        title: 'Ve qué han practicado los niños',
        body:
          'Con Familia, los padres pueden ver las sesiones completadas y cómo evoluciona el progreso por habilidad.',
        bullets: [
          'Consulta la actividad reciente y el tiempo por habilidad.',
          'Revisa las estadísticas de tu hijo: sesiones, minutos y XP.',
          'Habla del progreso por habilidad.',
          'Entorno familiar privado con roles de padres.'
        ]
      },
      {
        title: 'Inicia temporizadores para niños',
        body:
          'Los padres y el propietario pueden iniciar un temporizador para un niño. La sesión queda vinculada al niño, así que el progreso se ve en su cuenta.',
        bullets: [
          'Elige un niño y una habilidad desde el entorno familiar.',
          'Convierte el tiempo de práctica en un siguiente paso claro.',
          'Conecta minutos de concentración con XP y progreso.',
          'El temporizador funciona en tu propio móvil y el tiempo cuenta para tu hijo o hija.'
        ]
      },
      {
        title: 'Trabaja con tu hijo o hija hacia un objetivo',
        body:
          'Familia incluye objetivos semanales y mensajes de ánimo, para que el acompañamiento no sea solo control.',
        bullets: [
          'Fija objetivos en minutos o sesiones.',
          'Envía un mensaje de ánimo, acuerda una recompensa o crea un plan de práctica.',
          'Consulta un informe semanal de cada hijo o hija y, si lo activas, recibe un mensaje después de la práctica.',
          'Familia cuesta 6,99 € al mes o 69,99 € al año, con Premium para un máximo de 6 miembros.'
        ]
      }
    ],
    faq: [
      {
        question: '¿Los padres pueden iniciar temporizadores para niños?',
        answer:
          'Sí. Con Familia, padres y propietarios pueden iniciar temporizadores para niños dentro del entorno familiar.'
      },
      {
        question: '¿Puedo ver el progreso de mi hijo?',
        answer:
          'Sí. En un grupo familiar gratuito, ves cuánto tiempo ha practicado tu hijo o hija en los últimos 7 días. El plan Familia añade estadísticas completas, con sesiones, minutos, XP, desglose por habilidad y actividad reciente.'
      },
      {
        question: '¿Está Familia incluida en Premium?',
        answer:
          'No. Familia es una suscripción aparte para un máximo de 6 miembros, y todos tienen Premium. Además, los padres pueden iniciar un temporizador para un hijo o hija, ver todas sus estadísticas y un informe semanal, fijar objetivos y enviar mensajes de ánimo.'
      },
      {
        question: '¿SkillQuest está pensada para niños pequeños?',
        answer:
          'SkillQuest es para adultos y niños. Por debajo de la edad de consentimiento de tu país (de 13 a 16 años), un niño necesita el permiso de un padre o una madre para tener una cuenta. Con Familia, un padre o una madre también puede iniciar un temporizador para el niño.'
      }
    ]
  },
  'skill-tracker': {
    ...pages.en['skill-tracker'],
    title: 'Sigue habilidades, no solo tareas',
    metaTitle: 'App Skill Tracker | XP, niveles y progreso | SkillQuest',
    metaDescription:
      'SkillQuest es un Skill Tracker para estudio, deporte, música, lectura, programación y trabajo creativo. Usa temporizadores y sigue XP, niveles y progreso.',
    summary:
      'SkillQuest te ayuda a desarrollar habilidades conectando tiempo real de práctica con progreso, XP, niveles y estadísticas.',
    cardSummary:
      'Sigue habilidades, XP, niveles, días activos y tiempo de concentración en una app móvil.',
    primaryCta: 'Descargar SkillQuest',
    secondaryCta: 'Ver temporizadores de concentración',
    sections: [
      {
        title: 'Empieza con la habilidad, no con una tarea genérica',
        body:
          'SkillQuest orienta cada sesión hacia una habilidad, para que trabajo, aprendizaje y aficiones se conviertan en desarrollo visible.',
        bullets: [
          'Más de 180 habilidades, y una propia si tienes una cuenta gratuita.',
          'Sigue estudio, deporte, música, lectura, código y trabajo creativo.',
          'Combina temporizadores con XP, niveles y días activos.',
          'Ve qué habilidades reciben atención real.'
        ]
      },
      {
        title: 'Gamificación para practicar con regularidad',
        body:
          'XP, niveles y días activos hacen tangible el progreso, sin prometer resultados garantizados.',
        bullets: [
          'XP después de sesiones completadas.',
          'Niveles como hitos visibles.',
          'Días activos para rutinas repetidas.',
          'Amigos y retos para motivación adicional.'
        ]
      },
      {
        title: 'Empieza gratis y mejora tu plan cuando lo necesites',
        body:
          'El modo invitado y las funciones gratuitas ayudan a empezar. Premium añade más estadísticas, objetivos y temas. Familia da Premium a cada miembro y añade herramientas para padres.',
        bullets: [
          'Modo invitado para empezar rápido.',
          'Premium para más estadísticas, objetivos y temas.',
          'Familia para estructura entre padres e hijos.',
          'Más adelante, crea una cuenta gratuita para sincronizar tu progreso, sumar días activos, añadir amigos y participar en retos entre adultos.'
        ]
      }
    ],
    faq: [
      {
        question: '¿Qué habilidades puedo seguir?',
        answer:
          'SkillQuest puede usarse para estudio, trabajo, fitness, música, lectura, programación, proyectos creativos y rutinas propias.'
      },
      {
        question: '¿Puedo crear mis propias habilidades?',
        answer:
          'Sí, con una cuenta: una gratis y hasta 50 con Premium. Además, hay más de 180 habilidades listas para usar, desde la lectura hasta la programación.'
      },
      {
        question: '¿SkillQuest es un habit tracker?',
        answer:
          'SkillQuest se solapa con los habit trackers, pero se centra más en habilidades, tiempo de concentración, XP, niveles y progreso medible.'
      }
    ]
  },
  'progress-statistics': {
    ...pages.en['progress-statistics'], eyebrow: 'Seguimiento del progreso',
    title: 'Ve tu progreso en estadísticas, XP e historial de habilidades',
    metaTitle: 'Estadísticas de progreso | Skill Tracking y XP | SkillQuest',
    metaDescription:
      'Consulta tus estadísticas de SkillQuest por día y semana y, con Premium, por mes y año. Con Familia, los padres también ven las de sus hijos.',
    summary:
      'SkillQuest hace medible el tiempo de práctica con estadísticas, desgloses por habilidad, XP y progreso por periodo. Con una cuenta gratuita, también ves tus sesiones de los últimos 30 días.',
    cardSummary:
      'Estadísticas de minutos de concentración, sesiones, XP, habilidades y progreso de tus hijos con Familia.',
    primaryCta: 'Descargar SkillQuest',
    secondaryCta: 'Comparar planes',
    sections: [
      {
        title: 'Entiende adónde va tu tiempo',
        body:
          'Las estadísticas ayudan a ver patrones en el tiempo de práctica y el enfoque por habilidad, sin presentarlos como resultados garantizados.',
        bullets: [
          'Consulta sesiones y minutos por periodo.',
          'Con Premium o Familia: compara periodos, consulta tus récords y fija objetivos a largo plazo.',
          'Usa XP y niveles como señales de progreso.',
          'Con una cuenta: revisa tus sesiones de los últimos 30 días.'
        ]
      },
      {
        title: 'Los días activos muestran tu constancia',
        body:
          'Además del tiempo y los XP, SkillQuest cuenta los días en los que practicaste al menos 10 minutos.',
        bullets: [
          'Saltarte un día no le quita nada a tu total.',
          'Las estadísticas por día y semana son gratis. Por mes y año vienen con Premium.',
          'Los días activos son gratis con una cuenta.'
        ]
      },
      {
        title: 'Haz visible el progreso de tus hijos con Familia',
        body:
          'Con Familia, los padres pueden revisar el progreso de los niños y hablar con más claridad sobre el tiempo de práctica.',
        bullets: [
          'Estadísticas de tu hijo con sesiones, minutos y XP.',
          'Tiempo por habilidad y actividad reciente.',
          'Los objetivos y los mensajes de ánimo hacen más concreto el acompañamiento.',
          'Familia es una suscripción aparte para familias.'
        ]
      }
    ],
    faq: [
      {
        question: '¿Qué estadísticas muestra SkillQuest?',
        answer:
          'SkillQuest muestra tus sesiones, tus minutos, el desglose por habilidad y tu progreso por periodo. También ves tus XP y tus niveles.'
      },
      {
        question: '¿Puedo ver tendencias a largo plazo?',
        answer:
          'Sí, con Premium: por mes, por año y desde que empezaste. Las estadísticas por día y semana, hasta 30 días atrás, son gratis.'
      },
      {
        question: '¿Los padres pueden ver estadísticas de los niños?',
        answer:
          'Sí. Familia incluye las estadísticas de los niños para padres y propietarios dentro del entorno familiar.'
      }
    ]
  },
  'pomodoro-timer': {
    slug: 'pomodoro-timer',
    eyebrow: 'Temporizador Pomodoro',
    title: 'Un temporizador Pomodoro adaptado a tus habilidades',
    metaTitle: 'App temporizador Pomodoro | Sesiones de estudio y concentración | SkillQuest',
    metaDescription:
      'Usa SkillQuest como temporizador Pomodoro gratis para estudiar y concentrarte. Cada sesión de 25 minutos cuenta para tus XP, tus niveles y tu progreso.',
    summary:
      'El clásico ritmo Pomodoro de 25/5, integrado en SkillQuest para que cada sprint te dé XP, subas de nivel y avances en la habilidad que estás practicando.',
    cardSummary:
      'El clásico ritmo de concentración 25/5, vinculado a los XP, los niveles y el progreso de las habilidades.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Descarga SkillQuest',
    secondaryCta: 'Compara las técnicas de temporizador',
    sections: [
      {
        title: 'La técnica Pomodoro, sin necesidad de una app aparte',
        body:
          'La técnica Pomodoro divide el trabajo en sesiones cortas y concentradas con descansos regulares. SkillQuest incluye esto como una de sus varias técnicas de temporizador, así que no necesitas una app de Pomodoro aparte junto a tu registro.',
        bullets: [
          'Sesiones de concentración de 25 minutos con descansos incorporados.',
          'Está disponible en el plan gratuito, sin necesidad de suscripción.',
          'Sirve para estudiar, hacer tareas del trabajo, leer o para cualquier habilidad de la que quieras llevar un seguimiento.',
        ]
      },
      {
        title: 'Cada sprint cuenta para una habilidad',
        body:
          'Un temporizador Pomodoro por sí solo solo mide el tiempo. SkillQuest vincula cada sprint a la habilidad que has elegido, así que tu concentración se convierte en un progreso visible.',
        bullets: [
          'Gana XP cada vez que termines una sesión de Pomodoro.',
          'Consulta en tus estadísticas cuánto tiempo dedicas a cada habilidad.',
          'Con una cuenta gratuita, también sumas días activos.',
        ]
      },
      {
        title: 'Más allá de Pomodoro, cuando necesitas algo más',
        body:
          'Hay tareas que requieren sesiones de concentración más largas o más flexibles que 25 minutos. SkillQuest incluye otras técnicas a las que puedes cambiar sin salir de la app.',
        bullets: [
          '«Deep Work» y «52-17» para sesiones más largas.',
          '«Flowtime» y «Hasta la hora» para duraciones flexibles.',
          'Todas las técnicas son gratis. Con Premium puedes guardar una serie personalizada, como 4 × 25 minutos.',
        ]
      },
    ],
    faq: [
      {
        question: '¿El temporizador Pomodoro es gratis en SkillQuest?',
        answer:
          'Sí. Pomodoro es gratis, igual que los XP, los niveles y las estadísticas por día y semana.'
      },
      {
        question: '¿Puedo usar la técnica Pomodoro para estudiar?',
        answer:
          'Sí. Elige una habilidad de estudio, como matemáticas, e inicia un temporizador Pomodoro. Cada sprint cuenta para esa habilidad.'
      },
      {
        question: '¿Qué pasa cuando acaba una sesión de Pomodoro?',
        answer:
          'La sesión se suma a tus estadísticas de habilidad y te da XP, así que el tiempo que dedicas a concentrarte se convierte en un progreso visible.'
      },
    ]
  },
  'active-days': {
    ...pages.en['active-days'],
    eyebrow: 'Días activos',
    title: 'Días activos: ve con qué regularidad practicas',
    metaTitle: 'Días activos | Ve con qué frecuencia practicas | SkillQuest',
    metaDescription:
      'SkillQuest cuenta los días activos: cada día con al menos 10 minutos de práctica. Saltarte un día no cuesta nada y tu total nunca vuelve a cero.',
    summary:
      'Un día cuenta como día activo en cuanto practicas al menos 10 minutos en total ese día. Tu total solo sube, así que saltarte un día no te cuesta nada y tu práctica regular se sigue viendo.',
    cardSummary:
      'Los días con al menos 10 minutos de práctica suman un total que nunca vuelve a cero.',
    primaryCta: 'Descargar SkillQuest',
    secondaryCta: 'Ver temporizadores de concentración',
    sections: [
      {
        title: 'Qué cuenta como día activo',
        body:
          'Practica al menos 10 minutos en total en un día, con cualquier temporizador y cualquier habilidad, y ese día cuenta como día activo.',
        bullets: [
          'Cada minuto completo de práctica te da 1 XP, así que 10 minutos son 10 XP.',
          'Las sesiones más cortas del mismo día se suman.',
          'Cada día cuenta una vez, practiques el tiempo que practiques.'
        ]
      },
      {
        title: 'Saltarte un día no cuesta nada',
        body:
          'Los días activos no tienen que ser seguidos. Si te saltas un día, tu total se queda exactamente donde estaba.',
        bullets: [
          'Tu total solo sube y nunca vuelve a cero.',
          'No hay nada que proteger ni nada que perder.',
          'Retómalo cuando te venga bien.'
        ]
      },
      {
        title: 'Hitos que muestran tu práctica regular',
        body:
          'Con las semanas y los meses, los días activos muestran con qué frecuencia practicaste de verdad, no solo cuánto tiempo.',
        bullets: [
          'Hitos a los 7, 30 y 100 días activos, y más allá.',
          'Algunos temas se desbloquean al alcanzar cierto número de días activos.',
          'Los adultos pueden retar a un amigo a una Batalla de días activos.'
        ]
      }
    ],
    faq: [
      {
        question: '¿Qué es un día activo en SkillQuest?',
        answer:
          'Un día en el que practicas al menos 10 minutos en total con un temporizador. Cada día cuenta una vez para tu total.'
      },
      {
        question: '¿Qué pasa si me salto un día?',
        answer:
          'Nada. Saltarte un día no te quita nada: tu total sigue igual y nunca vuelve a cero.'
      },
      {
        question: '¿Los días activos son gratis?',
        answer:
          'Sí, con una cuenta gratuita. Los XP, los niveles y las estadísticas por día y semana también son gratis.'
      }
    ]
  },
  'friends-challenges': {
    slug: 'friends-challenges',
    eyebrow: 'Amigos y retos',
    title: 'Haz que el progreso sea un poco más social',
    metaTitle: 'App «Amigos y retos» | Compromiso para mejorar la concentración y las habilidades | SkillQuest',
    metaDescription:
      'Añade amigos, inicia una Carrera XP o una Batalla de días activos y decide qué compartes gracias a los controles de privacidad de SkillQuest.',
    summary:
      'Añade amigos, lanza retos y suma un extra de compromiso cuando te apetezca, con controles de privacidad para que decidas tú lo que compartes.',
    cardSummary:
      'Amigos, retos y un feed de actividades, con opciones de privacidad que controlas tú.',
    screenshot: '01-home-progress.png',
    primaryCta: 'Descarga SkillQuest',
    secondaryCta: 'Cómo funcionan los días activos',
    sections: [
      {
        title: 'Añade amigos para que te hagan rendir cuentas de verdad',
        body:
          'Un progreso que solo sigues tú es fácil de pasar por alto. Añadir amigos en SkillQuest te aporta ese sentido de la responsabilidad que te dan las personas que realmente conoces.',
        bullets: [
          'Envía y acepta solicitudes de amistad desde la app.',
          'Mira las estadísticas de un amigo cuando las comparta contigo.',
          'Un botón de privacidad te permite controlar lo que compartes.',
        ]
      },
      {
        title: 'Retos que nos acercan a un objetivo común',
        body:
          'Los retos convierten el esfuerzo individual en un esfuerzo conjunto, ya sea en una Carrera XP o en una Batalla de días activos.',
        bullets: [
          'Los amigos adultos pueden iniciar juntos una Carrera XP o una Batalla de días activos.',
          'Consulta el progreso del reto y la actividad reciente.',
          'Mira quién va en cabeza sin perder de vista tu propio progreso.',
        ]
      },
      {
        title: 'Un feed de actividades para amigos',
        body:
          'Tus amigos pueden ver cuándo terminas una sesión o alcanzas un nivel nuevo, así que tu progreso se nota sin convertirse en un feed público.',
        bullets: [
          'Las sesiones terminadas y los niveles nuevos aparecen automáticamente.',
          'Los adultos pueden desactivar la opción de compartir en los ajustes. Para los menores de 18 años, siempre está desactivada.',
          'Hecho para amigos y contactos aceptados, no para un muro público.',
        ]
      },
    ],
    faq: [
      {
        question: '¿Necesito tener amigos para usar SkillQuest?',
        answer:
          'No, los amigos y los retos son opcionales, y para usarlos necesitas una cuenta. Los retos son para adultos. Los menores de 18 años necesitan permiso de su madre o padre para añadir amigos.'
      },
      {
        question: '¿Puedo controlar lo que ven mis amigos?',
        answer:
          'Sí. Los adultos eligen en los ajustes si sus amigos pueden ver su progreso. Para los menores de 18 años, la opción de compartir siempre está desactivada.'
      },
      {
        question: '¿Qué tipo de retos puedo poner en marcha?',
        answer:
          'Una Carrera XP, para ver quién gana más XP, o una Batalla de días activos, para ver quién suma más días activos. Ambas son entre dos adultos y duran de 1 a 30 días.'
      },
    ]
  },
  'study-timer': {
    slug: 'study-timer',
    eyebrow: 'Temporizador de estudio',
    title: 'Un temporizador de estudio que hace mucho más que marcar el tiempo',
    metaTitle: 'App temporizador de estudio | Registra tus sesiones por asignatura | SkillQuest',
    metaDescription:
      'Usa SkillQuest como temporizador de estudio para exámenes, deberes y repaso. Registra el tiempo por asignatura con XP, niveles y estadísticas.',
    summary:
      'Convierte las sesiones de estudio en un progreso visible por asignatura, con temporizadores de concentración, XP y estadísticas pensadas para el estudio repetido, no solo para una cuenta atrás puntual.',
    cardSummary:
      'Sesiones de estudio registradas por asignatura, con XP, niveles y estadísticas.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Empieza a estudiar con SkillQuest',
    secondaryCta: 'Compara los temporizadores de concentración',
    sections: [
      {
        title: 'Lleva un control del tiempo que dedicas a cada asignatura, no solo del tiempo total',
        body:
          'Elige una habilidad para cada asignatura, para que puedas ver exactamente cómo se distribuye el tiempo de estudio, y no solo una cifra global.',
        bullets: [
          'Elige una habilidad por asignatura, como matemáticas, biología o historia.',
          'Elige entre Pomodoro, Deep Work o Flowtime según la tarea.',
          'Consulta los totales por asignatura y, con una cuenta, tus sesiones de los últimos 30 días.',
        ]
      },
      {
        title: 'Estructura integrada para los periodos de exámenes',
        body:
          'Estudiar para los exámenes suele implicar alternar entre sesiones cortas de repaso y sesiones más largas e intensas. SkillQuest te permite hacer ambas cosas sin necesidad de configuraciones adicionales.',
        bullets: [
          'Sprints cortos del método Pomodoro para fichas de estudio y repaso rápido.',
          'Sesiones más largas de «Deep Work» o «Flowtime» para hacer exámenes de práctica.',
          'Descansos inteligentes que se adaptan a la técnica que elijas.',
        ]
      },
      {
        title: 'Motivación para el largo plazo',
        body:
          'Es más fácil mantener las rutinas de estudio cuando el progreso se ve, y no solo se intuye.',
        bullets: [
          'Los XP y los niveles por asignatura te permiten ver el progreso que vas haciendo.',
          'Con una cuenta gratuita, los días activos muestran con qué regularidad estudias.',
          'Las estadísticas muestran a qué asignaturas dedicas tiempo y a cuáles no.',
        ]
      },
    ],
    faq: [
      {
        question: '¿Puedo llevar un control del tiempo de estudio por asignatura?',
        answer:
          'Sí. Elige una habilidad para cada asignatura, como matemáticas o biología, y SkillQuest lleva un registro del tiempo, los XP y las estadísticas por separado para cada una.'
      },
      {
        question: '¿Qué temporizador es el mejor para estudiar?',
        answer:
          'La técnica del Pomodoro funciona bien para las sesiones cortas de repaso, mientras que el «Deep Work» o el «Flowtime» son más adecuados para sesiones más largas de estudio o de simulacros de examen.'
      },
      {
        question: '¿El temporizador de estudio es gratis?',
        answer:
          'Sí. El seguimiento de habilidades, el método Pomodoro, los XP y los niveles están disponibles en el plan gratuito.'
      },
    ]
  },
  'deep-work-flowtime': {
    slug: 'deep-work-flowtime',
    eyebrow: 'Deep Work & Flowtime',
    title: 'Bloques de concentración más largos para trabajos que requieren profundidad',
    metaTitle: 'Temporizador para Deep Work & Flowtime | Sesiones de concentración más largas | SkillQuest',
    metaDescription:
      'Usa Deep Work, 52-17 y Flowtime en SkillQuest para sesiones de concentración más largas y sin interrupciones. Gratis, con tu propia duración en Flowtime.',
    summary:
      'Cuando una tarea requiere un sprint de más de 25 minutos, Deep Work, 52-17 y Flowtime te ofrecen bloques de concentración más largos y flexibles que, además, cuentan para los XP y el progreso.',
    cardSummary:
      'Deep Work, 52-17 y Flowtime para sesiones de concentración más largas y flexibles.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Descarga SkillQuest',
    secondaryCta: 'Ver todas las técnicas de temporizador',
    sections: [
      {
        title: '«Deep Work» para sesiones de concentración sin interrupciones',
        body:
          '«Deep Work» está pensado para sesiones largas en las que te centras en una sola tarea, para ese tipo de trabajo que pierde valor si te interrumpen cada 25 minutos.',
        bullets: [
          'Bloques de concentración más largos que los del método Pomodoro, centrados en una sola tarea.',
          'Cuenta para los mismos XP, los mismos niveles y las mismas estadísticas que cualquier otra sesión.',
          'Gratis, como cualquier otra técnica de temporizador.',
        ]
      },
      {
        title: '52-17 para un ritmo estructurado con bloques largos',
        body:
          '52 minutos de concentración seguidos de un descanso de 17 minutos es un ritmo que se basa en los ciclos naturales de atención, muy útil para sesiones largas de trabajo o estudio.',
        bullets: [
          'Una proporción fija entre concentración y descanso, inspirada en la investigación.',
          'Ideal para sesiones de trabajo o estudio de varias horas.',
          'Gratis, junto con las demás técnicas de temporizador.',
        ]
      },
      {
        title: 'Flowtime: sesiones flexibles que puedes hacer a tu propio ritmo',
        body:
          'Con Flowtime eliges cuánto tiempo trabajas, de 1 a 120 minutos. La sesión cuenta como cualquier otra.',
        bullets: [
          'Una duración a tu medida, que decides tú en lugar de seguir una técnica fija.',
          'Ideal para trabajos creativos, programar o sesiones de escritura.',
          'Los descansos inteligentes varían según la duración de la sesión.',
        ]
      },
    ],
    faq: [
      {
        question: '¿Cuál es la diferencia entre el «Deep Work» y el «Flowtime»?',
        answer:
          'El «Deep Work» es un bloque de concentración más largo y de duración fija, mientras que el «Flowtime» te permite establecer una duración personalizada y trabajar a tu propio ritmo.'
      },
      {
        question: '¿El método 52-17 es lo mismo que el Pomodoro?',
        answer:
          'No. 52-17 utiliza periodos de concentración y descansos más largos que el ritmo clásico Pomodoro de 25/5.'
      },
      {
        question: '¿Estas técnicas de temporizador son gratis?',
        answer:
          'Sí. «Deep Work», «52-17» y «Flowtime» son gratis, incluida tu propia duración en «Flowtime».'
      },
    ]
  },
  themes: {
    slug: 'themes',
    eyebrow: 'Temas',
    title: 'Haz que SkillQuest parezca tu propia app',
    metaTitle: 'Temas y personalización de la app | Temas claros, oscuros y desbloqueables | SkillQuest',
    metaDescription:
      'SkillQuest tiene modo claro, oscuro y de sistema, además de temas que desbloqueas con tu progreso, para que la app tenga el aspecto que quieras.',
    summary:
      'El modo claro, el modo oscuro, el modo del sistema y un conjunto de temas desbloqueables te permiten personalizar SkillQuest a tu gusto, y algunos temas dependen de tu propio progreso.',
    cardSummary:
      'Modo claro, oscuro y de sistema, además de temas que vas desbloqueando a medida que avanzas.',
    screenshot: '07-themes-profile.png',
    primaryCta: 'Descarga SkillQuest',
    secondaryCta: 'Descubre cómo funcionan los días activos',
    sections: [
      {
        title: 'Modo claro, oscuro y de sistema',
        body:
          'SkillQuest se adapta a la configuración de tu dispositivo por defecto, pero puedes fijarlo en el modo claro u oscuro cuando quieras.',
        bullets: [
          'El modo del sistema se adapta automáticamente a tu dispositivo.',
          'Puedes cambiar al modo claro u oscuro manualmente en cualquier momento.',
          'Todos los temas están diseñados según los estándares de Material 3 para garantizar un contraste uniforme.',
        ]
      },
      {
        title: 'Temas que desbloqueas, no solo eliges',
        body:
          'Algunos temas están vinculados a tu progreso, así que la personalización se convierte en otra forma de crecimiento visible, no solo en un menú de ajustes.',
        bullets: [
          'Desbloquea temas adicionales a medida que vas avanzando.',
          'Los desbloqueos gratuitos se ofrecen junto con las opciones de temas Premium.',
          'Con una cuenta gratuita, desbloqueas temas al subir de nivel y alcanzar hitos de días activos.',
        ]
      },
      {
        title: 'Una personalización que se mantiene coherente',
        body:
          'Los temas cambian el color y el estilo, pero no la estructura de la app, así que cambiar de tema nunca significa tener que volver a aprender dónde están las cosas.',
        bullets: [
          'Diseño uniforme en todos los temas.',
          'Los colores se adaptan sin que se pierda la legibilidad ni el contraste.',
          'Funciona igual tanto para el seguimiento de habilidades como para los temporizadores y las estadísticas.',
        ]
      },
    ],
    faq: [
      {
        question: '¿SkillQuest es compatible con el modo oscuro?',
        answer:
          'Sí. SkillQuest es compatible con el modo claro, el modo oscuro y un modo de sistema que se adapta a tu dispositivo.'
      },
      {
        question: '¿Cómo puedo desbloquear más temas?',
        answer:
          'Con una cuenta gratuita, algunos temas se desbloquean con tu progreso, como los niveles y los días activos. Premium añade temas extra.'
      },
      {
        question: '¿Los temas cambian el funcionamiento de la app?',
        answer:
          'No. Los temas solo cambian el aspecto. El seguimiento de habilidades, los temporizadores y las estadísticas funcionan igual en todos los temas.'
      },
    ]
  },
  'guest-mode': {
    slug: 'guest-mode',
    eyebrow: 'Modo invitado',
    title: 'Prueba SkillQuest antes de crear una cuenta',
    metaTitle: 'Modo invitado | Prueba SkillQuest sin crear una cuenta | SkillQuest',
    metaDescription:
      'Con el modo invitado de SkillQuest puedes registrar habilidades, usar temporizadores y ganar XP en tu dispositivo antes de crear una cuenta.',
    summary:
      'El modo invitado te ahorra el paso de registrarte. Lleva un seguimiento de tus habilidades, usa temporizadores de concentración y gana XP directamente en tu dispositivo; luego, crea una cuenta cuando quieras.',
    cardSummary:
      'Prueba las funciones básicas de seguimiento de habilidades y los temporizadores de concentración sin necesidad de registrarte, antes de crear una cuenta.',
    screenshot: '01-home-progress.png',
    primaryCta: 'Empieza como invitado',
    secondaryCta: 'Compara las versiones Gratis, Premium y Familia',
    sections: [
      {
        title: 'No hace falta tener una cuenta para empezar',
        body:
          'El modo invitado te permite abrir SkillQuest y empezar a hacer un seguimiento de una habilidad al instante, sin tener que registrarte.',
        bullets: [
          'Las funciones básicas de seguimiento de habilidades, los temporizadores de concentración, los XP y los niveles funcionan en el modo invitado.',
          'El progreso se guarda localmente en tu dispositivo.',
          'No hace falta un correo electrónico ni una cuenta para probar la app.',
        ]
      },
      {
        title: 'Crea una cuenta cuando te parezca oportuno',
        body:
          'El modo invitado es un punto de partida, no un callejón sin salida. Cuando quieras sincronizar, añadir amigos o participar en retos, crea una cuenta. La app te pregunta entonces si quieres añadir el progreso del modo invitado.',
        bullets: [
          'Tú decides si el progreso del modo invitado pasa a tu cuenta.',
          'Te permite sincronizar entre dispositivos y usar amigos y retos.',
          'Sin presión para decidir antes de haber probado la app.',
        ]
      },
      {
        title: 'Qué funciones están limitadas en el modo invitado',
        body:
          'Algunas funciones necesitan una cuenta, como los amigos, los días activos, los temas adicionales y la sincronización entre dispositivos.',
        bullets: [
          'Para acceder a los amigos y los retos, necesitas una cuenta.',
          'Para un grupo familiar necesitas una cuenta. Para iniciar un temporizador para tu hijo o hija y ver todas sus estadísticas, también necesitas la suscripción familiar.',
          'El progreso del modo invitado está solo en tu dispositivo hasta que lo añades a una cuenta.',
        ]
      },
    ],
    faq: [
      {
        question: '¿Necesito una cuenta para usar SkillQuest?',
        answer:
          'No. El modo invitado te permite usar las funciones básicas de seguimiento de habilidades y los temporizadores de concentración sin necesidad de crear una cuenta.'
      },
      {
        question: '¿Qué pasa con mi progreso si me hago una cuenta más adelante?',
        answer:
          'La app te pregunta si quieres añadirlo a tu cuenta nueva. Di que sí en los 7 días siguientes al registro, porque después ya no se puede añadir.'
      },
      {
        question: '¿Qué es lo que no puedo hacer en el modo invitado?',
        answer:
          'Para todo esto necesitas una cuenta: amigos, retos, un grupo familiar, días activos, un registro de práctica, una habilidad propia, temas adicionales y ver tu progreso en más de un dispositivo.'
      },
    ]
  },
};

pages.it = {
  'focus-timer': {
    ...pages.en['focus-timer'],
    title: 'Un timer di concentrazione che tiene traccia dei tuoi progressi',
    eyebrow: 'Timer di concentrazione',
    metaTitle: 'Timer di concentrazione | Pomodoro, Deep Work, Flowtime | SkillQuest',
    metaDescription:
      'Usa SkillQuest come timer di concentrazione per Pomodoro, Deep Work, 52-17, Flowtime, Fino all’ora ed EMOM. Ogni sessione conta per XP e livelli.',
    summary:
      'Avvia un timer per l’abilità su cui stai lavorando. SkillQuest collega i minuti di concentrazione a XP, livelli, statistiche e crescita visibile.',
    cardSummary:
      'Pomodoro, Deep Work, Flowtime e altre modalità timer collegate al progresso reale delle tue abilità.',
    primaryCta: 'Scarica SkillQuest',
    secondaryCta: 'Confronta i piani',
    sections: [
      {
        title: 'Scegli il timer adatto alla tua attività',
        body:
          'SkillQuest supporta diverse forme di concentrazione, così non devi limitarti al solo Pomodoro.',
        bullets: [
          'Pomodoro per brevi sprint di studio e lavoro.',
          'Deep Work e 52-17 per blocchi di concentrazione più lunghi.',
          'Flowtime e Fino all’ora per sessioni flessibili.',
          'EMOM per allenamenti a intervalli e routine attive.'
        ]
      },
      {
        title: 'Ogni minuto conta per un’abilità',
        body:
          'Il timer non è slegato dai tuoi progressi. Prima scegli un’abilità, poi vedi crescere XP, livelli e statistiche.',
        bullets: [
          'Guadagna XP dopo le sessioni completate.',
          'Monitora il tempo di concentrazione per abilità.',
          'Vedi nelle statistiche come si divide il tuo tempo tra le abilità.',
          'Con un account gratuito accumuli anche giorni attivi.'
        ]
      },
      {
        title: 'Tutte le tecniche sono gratuite',
        body:
          'Tutte le tecniche di timer e la durata che scegli tu sono gratis. Premium aggiunge più statistiche, obiettivi e temi.',
        bullets: [
          'Pomodoro, 52-17, Deep Work e Flowtime senza costi.',
          'Imposta la tua durata con Flowtime.',
          'Anche XP, livelli e statistiche per giorno e settimana sono gratis.',
          'Premium costa 3,99 € al mese o 39,99 € all’anno, con lo storico completo, più obiettivi e più temi.'
        ]
      }
    ],
    faq: [
      {
        question: 'SkillQuest è un’app Pomodoro?',
        answer:
          'Sì. SkillQuest supporta Pomodoro e altre modalità di concentrazione come 52-17, Deep Work, Flowtime, Fino all’ora ed EMOM. Sono tutte gratuite.'
      },
      {
        question: 'I timer sono collegati alle abilità?',
        answer:
          'Sì. Le sessioni completate sono collegate all’abilità selezionata, rendendo visibili XP, statistiche e progresso.'
      },
      {
        question: 'Posso usare durate personalizzate?',
        answer:
          'Sì. Con Flowtime imposti tu la durata, ed è gratuito.'
      }
    ]
  },
  family: {
    ...pages.en.family, eyebrow: 'Famiglia',
    title: 'Aiuta i tuoi figli a esercitarsi con metodo, obiettivi e progressi visibili',
    metaTitle: 'Piano Famiglia per genitori | Timer, obiettivi e statistiche | SkillQuest',
    metaDescription:
      'Con SkillQuest Famiglia, i genitori possono avviare timer per i figli, vedere le loro statistiche, fissare obiettivi settimanali e inviare incoraggiamenti.',
    summary:
      'Il piano Famiglia offre ai genitori una struttura, senza togliere ai figli il controllo dei propri progressi. Timer, obiettivi, XP e incoraggiamenti rendono concreta la pratica.',
    cardSummary:
      'Con il piano Famiglia, i genitori possono avviare i timer, vedere le statistiche dei figli, fissare obiettivi e inviare incoraggiamenti.',
    primaryCta: 'Vedi il piano Famiglia',
    secondaryCta: 'Scarica l’app',
    sections: [
      {
        title: 'Vedi quanto si esercitano i tuoi figli',
        body:
          'Con il piano Famiglia, i genitori possono vedere le sessioni completate e come crescono i progressi in ogni abilità.',
        bullets: [
          'Consulta l’attività recente dei figli e il tempo per abilità.',
          'Controlla le statistiche dei figli: sessioni, minuti e XP.',
          'Parla dei progressi per abilità.',
          'Spazio familiare privato con ruoli per i genitori.'
        ]
      },
      {
        title: 'Avvia timer per i figli',
        body:
          'Con il piano Famiglia, genitori e proprietari possono avviare un timer per un figlio. La sessione viene collegata al figlio, così i suoi progressi restano visibili nel suo account.',
        bullets: [
          'Scegli un figlio e un’abilità dalla sezione Famiglia.',
          'Avvia una sessione di pratica quando serve un obiettivo chiaro.',
          'Collega minuti di concentrazione a XP e progresso.',
          'Il timer scorre sul tuo telefono e il tempo conta per tuo figlio.'
        ]
      },
      {
        title: 'Obiettivi da raggiungere insieme',
        body:
          'Il piano Famiglia offre obiettivi settimanali e incoraggiamenti, così il sostegno dei genitori non si riduce al semplice controllo.',
        bullets: [
          'Imposta obiettivi in minuti o sessioni.',
          'Invia un incoraggiamento, concorda una ricompensa o crea un programma di pratica.',
          'Offri alla famiglia un percorso chiaro da seguire.',
          'Il piano Famiglia costa 6,99 € al mese o 69,99 € all’anno, con Premium per un massimo di 6 membri.'
        ]
      }
    ],
    faq: [
      {
        question: 'I genitori possono avviare timer per i figli?',
        answer:
          'Sì. Con il piano Famiglia, genitori e proprietari possono avviare i timer per i figli all’interno della sezione Famiglia.'
      },
      {
        question: 'Posso vedere i progressi di mio figlio?',
        answer:
          'Sì. In un gruppo famiglia gratuito vedi per quanto tempo tuo figlio si è esercitato negli ultimi 7 giorni. Il piano Famiglia aggiunge le statistiche complete, con sessioni, minuti, XP, suddivisione per abilità e attività recente.'
      },
      {
        question: 'Il piano Famiglia è incluso in Premium?',
        answer:
          'No. Famiglia è un abbonamento separato per un massimo di 6 membri, e tutti hanno Premium. I genitori possono anche avviare un timer per un figlio, vedere le statistiche complete e un rapporto settimanale, fissare obiettivi e inviare incoraggiamenti.'
      },
      {
        question: 'SkillQuest è pensata per bambini piccoli?',
        answer:
          'SkillQuest è per adulti e bambini. Sotto l’età del consenso del tuo paese (da 13 a 16 anni), un bambino ha bisogno del permesso di un genitore per avere un account. Con il piano Famiglia, un genitore può anche avviare un timer per il bambino.'
      }
    ]
  },
  'skill-tracker': {
    ...pages.en['skill-tracker'],
    title: 'Monitora le abilità, non solo le attività',
    eyebrow: 'Tracciamento delle abilità',
    metaTitle: 'App per tracciare le abilità | XP, livelli e progresso | SkillQuest',
    metaDescription:
      'Traccia le tue abilità con SkillQuest: studio, sport, musica, lettura, programmazione, creatività e routine. Avvia i timer e segui XP, livelli e progressi.',
    summary:
      'SkillQuest ti aiuta a sviluppare abilità collegando tempo reale di pratica a progresso, XP, livelli e statistiche.',
    cardSummary:
      'Monitora abilità, XP, livelli, giorni attivi e tempo di concentrazione in un’app mobile.',
    primaryCta: 'Scarica SkillQuest',
    secondaryCta: 'Vedi i timer di concentrazione',
    sections: [
      {
        title: 'Parti dall’abilità, non da un’attività generica',
        body:
          'SkillQuest orienta ogni sessione verso un’abilità, così lavoro, apprendimento e hobby diventano sviluppo visibile.',
        bullets: [
          'Più di 180 abilità e, con un account gratuito, anche un’abilità personale.',
          'Monitora studio, sport, musica, lettura, programmazione e lavoro creativo.',
          'Combina timer con XP, livelli e giorni attivi.',
          'Vedi quali abilità ricevono davvero attenzione.'
        ]
      },
      {
        title: 'Gamification per praticare con costanza',
        body:
          'XP, livelli e giorni attivi rendono il progresso concreto, senza promettere risultati garantiti.',
        bullets: [
          'XP dopo le sessioni completate.',
          'Livelli come traguardi visibili.',
          'Con un account gratuito, giorni attivi per routine ricorrenti.',
          'Con un account, amici e sfide tra adulti per una motivazione in più.'
        ]
      },
      {
        title: 'Inizia gratis, passa a un piano superiore quando serve',
        body:
          'La Modalità ospite e le funzioni gratuite aiutano a iniziare. Premium aggiunge più statistiche, obiettivi e temi. Il piano Famiglia aggiunge strumenti per i genitori e Premium per ogni membro.',
        bullets: [
          'Modalità ospite per iniziare subito.',
          'Premium per più statistiche, obiettivi e temi.',
          'Piano Famiglia per guidare la pratica dei figli.',
          'Sincronizzazione rispettosa della privacy per gli account.'
        ]
      }
    ],
    faq: [
      {
        question: 'Quali abilità posso monitorare?',
        answer:
          'Puoi usare SkillQuest per studio, lavoro, fitness, musica, lettura, programmazione, progetti creativi e routine personali.'
      },
      {
        question: 'Posso creare abilità personalizzate?',
        answer:
          'Sì, con un account: una gratis, fino a 50 con Premium. Puoi anche scegliere tra più di 180 abilità già pronte, dalla lettura alla programmazione.'
      },
      {
        question: 'SkillQuest è un habit tracker?',
        answer:
          'SkillQuest si sovrappone in parte agli habit tracker, ma si concentra di più su abilità, tempo di concentrazione, XP, livelli e progresso misurabile.'
      }
    ]
  },
  'progress-statistics': {
    ...pages.en['progress-statistics'],
    title: 'Vedi i tuoi progressi con statistiche, XP e storico delle abilità',
    eyebrow: 'Monitoraggio dei progressi',
    metaTitle: 'Statistiche di progresso | Tracciamento abilità e XP | SkillQuest',
    metaDescription:
      'Vedi le statistiche di SkillQuest per giorno e settimana e, con Premium, per mese e anno. Con Famiglia, i genitori vedono anche quelle dei figli.',
    summary:
      'SkillQuest rende misurabile il tempo di pratica con statistiche, suddivisioni per abilità, XP e progressi per periodo. Con un account gratuito vedi anche le tue sessioni degli ultimi 30 giorni.',
    cardSummary:
      'Statistiche su minuti di concentrazione, sessioni, XP e abilità e, con il piano Famiglia, sui progressi dei figli.',
    primaryCta: 'Scarica SkillQuest',
    secondaryCta: 'Confronta i piani',
    sections: [
      {
        title: 'Capisci dove va il tuo tempo',
        body:
          'Le statistiche ti aiutano a individuare schemi nel tempo di pratica e nella concentrazione per abilità, senza presentarli come risultati garantiti.',
        bullets: [
          'Vedi il tempo di pratica e le sessioni per periodo, e il tempo per abilità.',
          'Con Premium o Famiglia: confronta i periodi, vedi i tuoi record e fissa obiettivi a lungo termine.',
          'Usa XP e livelli come segnali di progresso.',
          'Con un account, rivedi le tue sessioni degli ultimi 30 giorni.'
        ]
      },
      {
        title: 'I giorni attivi mostrano la tua costanza',
        body:
          'Oltre a tempo e XP, SkillQuest conta i giorni in cui hai fatto pratica per almeno 10 minuti.',
        bullets: [
          'Un giorno saltato non toglie nulla al tuo totale.',
          'Statistiche per giorno e settimana gratis, con Premium anche per mese e anno.',
          'I giorni attivi sono gratis con un account.'
        ]
      },
      {
        title: 'Con il piano Famiglia rendi visibili i progressi dei figli',
        body:
          'Con il piano Famiglia, i genitori possono rivedere i progressi dei figli e rendere più semplice parlare del tempo di pratica.',
        bullets: [
          'Statistiche dei figli con sessioni, minuti e XP.',
          'Tempo per abilità e attività recente.',
          'Obiettivi e incoraggiamenti rendono il sostegno più concreto.',
          'Famiglia è un abbonamento separato, per un massimo di 6 membri.'
        ]
      }
    ],
    faq: [
      {
        question: 'Quali statistiche mostra SkillQuest?',
        answer:
          'SkillQuest mostra le tue sessioni, i minuti, la suddivisione per abilità e i progressi per periodo. Vedi anche i tuoi XP e i tuoi livelli.'
      },
      {
        question: 'Posso vedere trend a lungo termine?',
        answer:
          'Sì, con Premium: per mese, per anno o dall’inizio a oggi. Le statistiche per giorno e settimana, fino a 30 giorni fa, sono gratis.'
      },
      {
        question: 'I genitori possono vedere le statistiche dei figli?',
        answer:
          'Sì. Il piano Famiglia include le statistiche dei figli per genitori e proprietari nella sezione Famiglia.'
      }
    ]
  },
  'pomodoro-timer': {
    slug: 'pomodoro-timer',
    eyebrow: 'Timer Pomodoro',
    title: 'Un timer Pomodoro su misura per le tue abilità',
    metaTitle: 'Timer Pomodoro | Sessioni di studio e concentrazione | SkillQuest',
    metaDescription:
      'Timer Pomodoro gratuito per studiare e lavorare con concentrazione. Ogni sprint di 25 minuti conta per gli XP, i livelli e i progressi delle tue abilità.',
    summary:
      'Il classico ritmo Pomodoro 25/5, integrato in SkillQuest: ogni sprint conta per gli XP, i livelli e i progressi dell’abilità che stai esercitando.',
    cardSummary:
      'Il classico ritmo Pomodoro 25/5, legato a XP, livelli e progressi nelle abilità.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Scarica SkillQuest',
    secondaryCta: 'Confronta le tecniche di timer',
    sections: [
      {
        title: 'La tecnica del Pomodoro, senza un\'app dedicata',
        body:
          'Il metodo Pomodoro suddivide il lavoro in brevi sessioni concentrate, intervallate da pause regolari. SkillQuest integra questa tecnica tra le varie opzioni di timer disponibili, quindi non hai bisogno di un’app Pomodoro separata oltre al tuo tracker.',
        bullets: [
          'Sprint di concentrazione da 25 minuti con pause integrate.',
          'Disponibile nel piano gratuito, non serve alcun abbonamento.',
          'È utile per lo studio, le attività lavorative, la lettura o qualsiasi altra abilità che vuoi monitorare.',
        ]
      },
      {
        title: 'Ogni sprint conta per un\'abilità',
        body:
          'Un semplice timer Pomodoro misura soltanto il tempo. SkillQuest collega ogni sprint all’abilità che hai scelto, così la concentrazione si trasforma in un progresso tangibile.',
        bullets: [
          'Guadagna XP dopo ogni sessione Pomodoro completata.',
          'Guarda il tuo tempo per abilità nelle statistiche.',
          'Con un account gratuito accumuli anche giorni attivi.',
        ]
      },
      {
        title: 'Oltre il Pomodoro, quando ti serve qualcosa in più',
        body:
          'Alcune attività richiedono sessioni di concentrazione più lunghe o più flessibili rispetto ai 25 minuti. SkillQuest include altre tecniche a cui puoi passare senza uscire dall\'app.',
        bullets: [
          '"Deep Work" e "52-17" per le sessioni più lunghe.',
          '"Flowtime" e "Fino all’ora" per durate flessibili.',
          'Tutte le tecniche sono gratis. Con Premium puoi salvare una serie personalizzata, come 4 × 25 minuti.',
        ]
      },
    ],
    faq: [
      {
        question: 'Il timer Pomodoro è gratuito su SkillQuest?',
        answer:
          'Sì. Pomodoro è gratis, come gli XP, i livelli e le statistiche per giorno e settimana.'
      },
      {
        question: 'Posso usare il metodo Pomodoro per studiare?',
        answer:
          'Sì. Scegli un’abilità di studio, come matematica, e avvia un timer Pomodoro. Ogni sprint conta per quell’abilità.'
      },
      {
        question: 'Cosa succede quando finisce una sessione Pomodoro?',
        answer:
          'La sessione viene aggiunta alle statistiche delle tue abilità e ti fa guadagnare XP, così il tempo che dedichi alla concentrazione si trasforma in progressi tangibili.'
      },
    ]
  },
  'active-days': {
    ...pages.en['active-days'],
    eyebrow: 'Giorni attivi',
    title: 'Giorni attivi: guarda con quanta regolarità ti eserciti',
    metaTitle: 'Giorni attivi | Scopri quanto spesso ti eserciti | SkillQuest',
    metaDescription:
      'SkillQuest conta i giorni attivi: ogni giorno con almeno 10 minuti di pratica. Un giorno saltato non costa nulla e il tuo totale non si azzera mai.',
    summary:
      'Un giorno conta come giorno attivo quando quel giorno ti eserciti per almeno 10 minuti in totale. Il tuo totale può solo salire, quindi un giorno saltato non ti costa nulla e la pratica regolare resta visibile.',
    cardSummary:
      'I giorni con almeno 10 minuti di pratica si sommano in un totale che non si azzera mai.',
    primaryCta: 'Scarica SkillQuest',
    secondaryCta: 'Vedi i timer di concentrazione',
    sections: [
      {
        title: 'Cosa conta come giorno attivo',
        body:
          'Esercitati per almeno 10 minuti in totale in una giornata, con qualsiasi timer e qualsiasi abilità, e quel giorno conta come giorno attivo.',
        bullets: [
          'Ogni minuto intero di pratica vale 1 XP, quindi 10 minuti valgono 10 XP.',
          'Le sessioni più brevi della stessa giornata si sommano.',
          'Ogni giorno conta una volta sola, non importa per quanto tempo ti eserciti.'
        ]
      },
      {
        title: 'Un giorno saltato non costa nulla',
        body:
          'I giorni attivi non devono essere consecutivi. Se salti un giorno, il tuo totale resta esattamente dov’era.',
        bullets: [
          'Il tuo totale può solo salire e non si azzera mai.',
          'Non c’è niente da proteggere e niente da perdere.',
          'Riprendi quando ti va.'
        ]
      },
      {
        title: 'Traguardi che mostrano la pratica regolare',
        body:
          'Nel corso di settimane e mesi, i giorni attivi mostrano quanto spesso hai davvero fatto pratica, non solo per quanto tempo.',
        bullets: [
          'Traguardi a 7, 30 e 100 giorni attivi, e oltre.',
          'Alcuni temi si sbloccano quando raggiungi un certo numero di giorni attivi.',
          'Gli adulti possono sfidare un amico in una Battaglia dei giorni attivi.'
        ]
      }
    ],
    faq: [
      {
        question: 'Che cos’è un giorno attivo in SkillQuest?',
        answer:
          'Un giorno in cui ti eserciti per almeno 10 minuti in totale con un timer. Ogni giorno conta una volta nel tuo totale.'
      },
      {
        question: 'Cosa succede se salto un giorno?',
        answer:
          'Niente. Un giorno saltato non ti toglie nulla: il tuo totale resta uguale e non si azzera mai.'
      },
      {
        question: 'I giorni attivi sono gratuiti?',
        answer:
          'Sì, con un account gratuito. Anche XP, livelli e statistiche per giorno e settimana sono gratis.'
      }
    ]
  },
  'friends-challenges': {
    slug: 'friends-challenges',
    eyebrow: 'Amici e sfide',
    title: 'Rendi il progresso un po’ più social',
    metaTitle: 'Amici e sfide | Più motivazione per le tue abilità | SkillQuest',
    metaDescription:
      'Aggiungi amici, partecipa alle sfide (Gara XP, Battaglia dei giorni attivi) e condividi i progressi come vuoi, con le impostazioni sulla privacy di SkillQuest.',
    summary:
      'Aggiungi amici, lancia delle sfide e trova qualcuno che ti sproni quando ne hai bisogno, con impostazioni sulla privacy che ti permettono di condividere solo come vuoi tu.',
    cardSummary:
      'Amici, sfide e un feed delle attività, con impostazioni sulla privacy che decidi tu.',
    screenshot: '01-home-progress.png',
    primaryCta: 'Scarica SkillQuest',
    secondaryCta: 'Come funzionano i giorni attivi',
    sections: [
      {
        title: 'Aggiungi amici per non perdere la motivazione',
        body:
          'Se segui i tuoi progressi per conto tuo, è facile lasciar perdere. Con gli amici su SkillQuest hai la spinta in più che arriva dalle persone che conosci davvero.',
        bullets: [
          'Invia e accetta richieste di amicizia direttamente dall\'app.',
          'Vedi le statistiche di un amico quando le condivide.',
          'Un’opzione per la privacy ti permette di gestire la condivisione come vuoi.',
        ]
      },
      {
        title: 'Sfide per raggiungere un obiettivo insieme',
        body:
          'Le sfide trasformano l\'allenamento individuale in uno sforzo collettivo, che si tratti di una Gara XP o di una Battaglia dei giorni attivi.',
        bullets: [
          'Gli amici adulti possono avviare insieme una Gara XP o una Battaglia dei giorni attivi.',
          'Segui i progressi della sfida e le attività recenti insieme ai tuoi amici.',
          'Scopri chi è in testa senza perdere di vista i tuoi progressi.',
        ]
      },
      {
        title: 'Un feed delle attività per gli amici',
        body:
          'I tuoi amici possono vedere quando completi una sessione o raggiungi un nuovo livello, così i tuoi progressi si notano senza finire su una bacheca pubblica.',
        bullets: [
          'Le sessioni completate e i nuovi livelli compaiono in automatico.',
          'Gli adulti possono disattivare la condivisione nelle impostazioni. Per chi ha meno di 18 anni è sempre disattivata.',
          'Pensato per gli amici e i contatti approvati, non per una bacheca pubblica.',
        ]
      },
    ],
    faq: [
      {
        question: 'Devo avere degli amici per usare SkillQuest?',
        answer:
          'No, amici e sfide sono facoltativi e per usarli serve un account. Le sfide sono per adulti. Chi ha meno di 18 anni può aggiungere amici solo con il permesso di un genitore.'
      },
      {
        question: 'Posso decidere cosa vedono i miei amici?',
        answer:
          'Sì. Gli adulti scelgono nelle impostazioni se gli amici possono vedere i loro progressi. Per chi ha meno di 18 anni la condivisione è sempre disattivata.'
      },
      {
        question: 'Che tipo di sfide posso lanciare?',
        answer:
          'Una Gara XP (vince chi guadagna più XP) o una Battaglia dei giorni attivi (vince chi ha più giorni attivi). Entrambe sono tra due adulti e durano da 1 a 30 giorni.'
      },
    ]
  },
  'study-timer': {
    slug: 'study-timer',
    eyebrow: 'Timer per lo studio',
    title: 'Un timer per lo studio che non si limita a fare da cronometro',
    metaTitle: 'Timer per lo studio | Sessioni per materia | SkillQuest',
    metaDescription:
      'Usa SkillQuest come timer per lo studio: esami, compiti e ripassi. Tieni traccia del tempo per ogni materia, con XP, livelli e statistiche.',
    summary:
      'Trasforma le sessioni di studio in progressi tangibili per ogni materia, grazie a timer di concentrazione, XP e statistiche pensate per lo studio ripetuto, non solo per un singolo conto alla rovescia.',
    cardSummary:
      'Sessioni di studio registrate per materia, con XP, livelli e statistiche.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Inizia a studiare con SkillQuest',
    secondaryCta: 'Confronta i timer di concentrazione',
    sections: [
      {
        title: 'Tieni traccia del tempo dedicato allo studio per materia, non solo del totale',
        body:
          'Scegli un’abilità per ogni materia, così potrai vedere esattamente come si ripartisce il tempo dedicato allo studio, invece di avere solo un numero complessivo.',
        bullets: [
          'Scegli un’abilità per materia, come matematica, biologia o storia.',
          'Scegli tra Pomodoro, Deep Work o Flowtime a seconda dell\'attività.',
          'Vedi i totali per materia e, con un account, le tue sessioni degli ultimi 30 giorni.',
        ]
      },
      {
        title: 'Struttura integrata per i periodi d\'esame',
        body:
          'Studiare per gli esami spesso significa alternare brevi sessioni di ripasso a sessioni più lunghe e approfondite. SkillQuest supporta entrambe le modalità senza bisogno di configurazioni aggiuntive.',
        bullets: [
          'Brevi sessioni Pomodoro con le flashcard e un ripasso veloce.',
          'Sessioni più lunghe di Deep Work o Flowtime per le simulazioni d’esame.',
          'Pause intelligenti adatte alla tecnica che scegli.',
        ]
      },
      {
        title: 'Motivazione a lungo termine',
        body:
          'È più facile mantenere le abitudini di studio quando i progressi sono visibili, non solo intuibili.',
        bullets: [
          'I punti XP e i livelli per materia ti permettono di tenere sotto controllo i tuoi progressi.',
          'Con un account gratuito, i giorni attivi mostrano con quanta regolarità studi.',
          'Le statistiche mostrano a quali materie stai dedicando attenzione e a quali no.',
        ]
      },
    ],
    faq: [
      {
        question: 'Posso tenere traccia del tempo dedicato allo studio per ogni materia?',
        answer:
          'Sì. Scegli un’abilità per ogni materia, come matematica o biologia, e SkillQuest tiene traccia del tempo, degli XP e delle statistiche separatamente per ciascuna di esse.'
      },
      {
        question: 'Qual è il timer migliore per studiare?',
        answer:
          'Il metodo Pomodoro funziona bene per le sessioni di ripasso veloci, mentre il Deep Work o il Flowtime sono più adatti a sessioni più lunghe di studio o di simulazioni d’esame.'
      },
      {
        question: 'Il timer per lo studio è gratuito?',
        answer:
          'Sì. Il monitoraggio delle abilità, il metodo Pomodoro, gli XP e i livelli sono disponibili anche nella versione gratuita.'
      },
    ]
  },
  'deep-work-flowtime': {
    slug: 'deep-work-flowtime',
    eyebrow: 'Deep Work & Flowtime',
    title: 'Blocchi di concentrazione più lunghi per il lavoro che richiede approfondimento',
    metaTitle: 'Timer Deep Work e Flowtime | Concentrazione più lunga | SkillQuest',
    metaDescription:
      'Usa Deep Work, 52-17 e Flowtime su SkillQuest per sessioni di concentrazione più lunghe e senza interruzioni. Gratis, con la tua durata in Flowtime.',
    summary:
      'Quando un’attività richiede uno sprint più lungo di 25 minuti, Deep Work, 52-17 e Flowtime ti offrono blocchi di concentrazione più lunghi e flessibili che continuano a contare ai fini degli XP e dei progressi.',
    cardSummary:
      'Deep Work, 52-17 e Flowtime per sessioni di concentrazione più lunghe e flessibili.',
    screenshot: '02-focus-timer.png',
    primaryCta: 'Scarica SkillQuest',
    secondaryCta: 'Vedi tutte le tecniche di timer',
    sections: [
      {
        title: 'Deep Work per sessioni di concentrazione senza interruzioni',
        body:
          'Deep Work è pensato per sessioni prolungate dedicate a un’unica attività, per quel tipo di lavoro che perde valore se viene interrotto ogni 25 minuti.',
        bullets: [
          'Blocchi di concentrazione più lunghi rispetto al metodo Pomodoro, dedicati a un’unica attività.',
          'Conta ai fini degli XP, dei livelli e delle statistiche proprio come qualsiasi altra sessione.',
          'Gratuita, come ogni altra tecnica di timer.',
        ]
      },
      {
        title: '52-17 per un ritmo strutturato su sessioni lunghe',
        body:
          '52 minuti di concentrazione seguiti da una pausa di 17 minuti: è un ritmo che si basa sui cicli naturali dell\'attenzione, utile per sessioni di lavoro o studio più lunghe.',
        bullets: [
          'Un rapporto fisso tra concentrazione e pausa, ispirato alla ricerca.',
          'Ideale per sessioni di lavoro o studio che durano diverse ore.',
          'Gratuita, insieme alle altre tecniche di timer.',
        ]
      },
      {
        title: 'Flowtime per sessioni flessibili e personalizzate',
        body:
          'Con Flowtime scegli tu per quanto tempo lavorare, da 1 a 120 minuti. La sessione conta come tutte le altre.',
        bullets: [
          'Durata personalizzata, che decidi tu invece di seguire una tecnica fissa.',
          'Ideale per il lavoro creativo, la programmazione o le sessioni di scrittura.',
          'Le pause intelligenti si adattano alla durata della sessione.',
        ]
      },
    ],
    faq: [
      {
        question: 'Qual è la differenza tra "Deep Work" e "Flowtime"?',
        answer:
          'Il "Deep Work" è un blocco di concentrazione più lungo e con durata fissa, mentre il "Flowtime" ti permette di impostare una durata personalizzata e di lavorare al tuo ritmo.'
      },
      {
        question: 'Il metodo 52-17 è la stessa cosa del Pomodoro?',
        answer:
          'No. Il metodo 52-17 prevede periodi di concentrazione e pause più lunghi rispetto al classico ritmo Pomodoro 25/5.'
      },
      {
        question: 'Queste tecniche di timer sono gratuite?',
        answer:
          'Sì. Deep Work, 52-17 e Flowtime sono gratuiti, compresa la durata personalizzata in Flowtime.'
      },
    ]
  },
  themes: {
    slug: 'themes',
    eyebrow: 'Temi',
    title: 'Personalizza SkillQuest per renderla davvero tua',
    metaTitle: 'Temi e personalizzazione | Chiaro, scuro e sbloccabili | SkillQuest',
    metaDescription:
      'SkillQuest ha la modalità chiara, scura e di sistema. Con un account gratuito sblocchi altri temi con i tuoi progressi.',
    summary:
      'La modalità chiara, quella scura, la modalità di sistema e una serie di temi sbloccabili ti permettono di personalizzare l\'aspetto e l\'esperienza di SkillQuest proprio come vuoi tu, con alcuni temi legati ai tuoi progressi.',
    cardSummary:
      'Modalità chiara, scura e di sistema, oltre ai temi che sblocchi man mano che progredisci.',
    screenshot: '07-themes-profile.png',
    primaryCta: 'Scarica SkillQuest',
    secondaryCta: 'Scopri come funzionano i giorni attivi',
    sections: [
      {
        title: 'Modalità chiara, scura e di sistema',
        body:
          'SkillQuest si adatta automaticamente alle impostazioni del tuo dispositivo, ma puoi impostare la modalità chiara o scura quando vuoi.',
        bullets: [
          'La modalità di sistema si adatta automaticamente al tuo dispositivo.',
          'Puoi passare manualmente alla modalità chiara o scura in qualsiasi momento.',
          'Ogni tema è realizzato secondo gli standard di Material 3 per garantire un contrasto uniforme.',
        ]
      },
      {
        title: 'Temi da sbloccare, non solo da scegliere',
        body:
          'Alcuni temi sono legati ai tuoi progressi, quindi la personalizzazione diventa un’altra forma di crescita visibile, non solo un menu delle impostazioni.',
        bullets: [
          'Sblocca temi aggiuntivi continuando a progredire.',
          'I temi sbloccabili gratuitamente si affiancano alle opzioni del piano Premium.',
          'Con un account gratuito, i temi si sbloccano quando raggiungi certi livelli e traguardi di giorni attivi.',
        ]
      },
      {
        title: 'Una personalizzazione sempre coerente',
        body:
          'I temi cambiano il colore e l\'atmosfera, ma non la struttura dell\'app, quindi cambiare tema non significa mai dover reimparare dove si trovano le cose.',
        bullets: [
          'Layout uniforme in tutti i temi.',
          'I colori si adattano senza compromettere la leggibilità o il contrasto.',
          'Funziona allo stesso modo sia per il monitoraggio delle abilità, sia per i timer, sia per le statistiche.',
        ]
      },
    ],
    faq: [
      {
        question: 'SkillQuest supporta la modalità scura?',
        answer:
          'Sì. SkillQuest supporta la modalità chiara, la modalità scura e una modalità di sistema che si adatta alle impostazioni del tuo dispositivo.'
      },
      {
        question: 'Come faccio a sbloccare altri temi?',
        answer:
          'Con un account gratuito, alcuni temi si sbloccano con i tuoi progressi, ad esempio livelli e giorni attivi. Premium aggiunge temi extra.'
      },
      {
        question: 'I temi cambiano il funzionamento dell\'app?',
        answer:
          'No. I temi cambiano solo l\'aspetto. Il monitoraggio delle abilità, i timer e le statistiche funzionano allo stesso modo con tutti i temi.'
      },
    ]
  },
  'guest-mode': {
    slug: 'guest-mode',
    eyebrow: 'Modalità ospite',
    title: 'Prova SkillQuest prima di creare un account',
    metaTitle: 'Modalità ospite | Prova SkillQuest senza account | SkillQuest',
    metaDescription:
      'La Modalità ospite di SkillQuest ti permette di tracciare le tue abilità, usare i timer di concentrazione e guadagnare XP in locale, prima di creare un account.',
    summary:
      'La Modalità ospite ti permette di saltare la fase di registrazione. Tieni traccia delle tue abilità, imposta i timer di concentrazione e guadagna XP direttamente sul tuo dispositivo, poi crea un account quando vuoi.',
    cardSummary:
      'Prova le funzioni di monitoraggio delle abilità fondamentali e i timer di concentrazione in locale, prima di creare un account.',
    screenshot: '01-home-progress.png',
    primaryCta: 'Inizia come ospite',
    secondaryCta: 'Confronta i piani Gratis, Premium e Famiglia',
    sections: [
      {
        title: 'Non serve un account per iniziare',
        body:
          'La Modalità ospite ti permette di aprire SkillQuest e iniziare subito a monitorare un’abilità, senza dover prima registrarti.',
        bullets: [
          'Il monitoraggio delle abilità principali, i timer di concentrazione, l\'XP e i livelli funzionano in Modalità ospite.',
          'I progressi vengono salvati localmente sul tuo dispositivo.',
          'Non serve né un indirizzo email né un account per provare l\'app.',
        ]
      },
      {
        title: 'Crea un account quando vuoi',
        body:
          'La Modalità ospite è un punto di partenza, non un vicolo cieco. Quando ti servono la sincronizzazione, gli amici o le sfide, crea un account. L’app ti chiede poi se vuoi aggiungere i progressi fatti come ospite.',
        bullets: [
          'Scegli tu se portare con te i progressi fatti come ospite.',
          'Sblocca la sincronizzazione tra dispositivi, gli amici e le sfide.',
          'Non c\'è alcuna fretta di decidere prima di aver provato l\'app.',
        ]
      },
      {
        title: 'Cosa rimane limitato nella Modalità ospite',
        body:
          'Alcune funzioni richiedono un account, come gli amici, i giorni attivi, i temi extra e la sincronizzazione tra dispositivi.',
        bullets: [
          'Per gli amici e le sfide serve un account.',
          'Per un gruppo famiglia serve un account. Un timer per tuo figlio e le statistiche complete richiedono anche l’abbonamento Famiglia.',
          'I progressi fatti come ospite restano solo sul tuo dispositivo finché non li aggiungi a un account.',
        ]
      },
    ],
    faq: [
      {
        question: 'Devo avere un account per usare SkillQuest?',
        answer:
          'No. La Modalità ospite ti permette di usare le funzioni principali di monitoraggio delle abilità e i timer di concentrazione senza creare un account.'
      },
      {
        question: 'Cosa succede ai miei progressi se creo un account più avanti?',
        answer:
          'L’app ti chiede se vuoi aggiungerli al tuo nuovo account. Rispondi di sì entro 7 giorni dalla registrazione, perché dopo non è più possibile aggiungerli.'
      },
      {
        question: 'Cosa non posso fare in Modalità ospite?',
        answer:
          'Per queste cose serve un account: amici, sfide, un gruppo famiglia, giorni attivi, un diario di pratica, un’abilità personale, temi extra e vedere i tuoi progressi su più di un dispositivo.'
      },
    ]
  },
};

export function getFeatureLandingOverview(locale: Locale): FeatureOverviewCopy {
  return featureOverviewCopy[locale] ?? featureOverviewCopy.en;
}

/** The locales a guide exists in. hreflang, the sitemap and static params follow this. */
export function featureLandingLocales(slug: FeatureLandingSlug): readonly Locale[] {
  return isEnglishOnlySlug(slug) ? englishOnlyLocales : routing.locales;
}

/** The guides that exist in this locale, in display order. */
export function getFeatureLandingSlugs(locale: Locale): FeatureLandingSlug[] {
  return featureLandingSlugs.filter((slug) => featureLandingLocales(slug).includes(locale));
}

/** Every locale/slug pair that has a page, for generateStaticParams. */
export function featureLandingStaticParams(): Array<{locale: Locale; slug: FeatureLandingSlug}> {
  return routing.locales.flatMap((locale) =>
    getFeatureLandingSlugs(locale).map((slug) => ({locale, slug}))
  );
}

export function getFeatureLandingPages(locale: Locale): FeatureLandingPage[] {
  return getFeatureLandingSlugs(locale).flatMap((slug) => {
    const page = getFeatureLandingPage(locale, slug);
    return page ? [page] : [];
  });
}

export function getFeaturedFeatureLandingPages(locale: Locale): FeatureLandingPage[] {
  const localizedPages = pages[locale] ?? pages.en;
  return featuredFeatureLandingSlugs.map((slug) => localizedPages[slug]);
}

/** The guide for this locale and slug, or null when it does not exist in this locale. */
export function getFeatureLandingPage(
  locale: Locale,
  slug: string
): FeatureLandingPage | null {
  if (isEnglishOnlySlug(slug)) {
    return englishOnlyLocales.includes(locale) ? englishOnlyPages[slug] : null;
  }

  if (!isTranslatedSlug(slug)) {
    return null;
  }

  const localizedPages = pages[locale] ?? pages.en;
  return localizedPages[slug] ?? pages.en[slug];
}
