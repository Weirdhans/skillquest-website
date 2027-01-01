import type {Metadata} from 'next';
import Footer from '@/components/Footer';
import {routing} from '@/i18n/routing';
import {
  createPageMetadata,
  isLocale,
  type Locale
} from '@/lib/marketing';
import {getChangelogEntries} from '@/lib/changelog';

type ChangelogPageCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  subtitle: string;
};

const copyByLocale: Record<Locale, ChangelogPageCopy> = {
  en: {
    metaTitle: "What's New | SkillQuest Changelog",
    metaDescription:
      'See what is new in the SkillQuest app and on skill-quest.app, with the newest changes first.',
    eyebrow: "What's new",
    heading: 'Recent changes to SkillQuest',
    subtitle:
      "What changed in the app and on the website, newest first."
  },
  nl: {
    metaTitle: 'Wat is er nieuw | SkillQuest changelog',
    metaDescription:
      'Bekijk wat er nieuw is in de SkillQuest-app en op skill-quest.app, met de nieuwste wijzigingen bovenaan.',
    eyebrow: 'Wat is er nieuw',
    heading: 'Recente wijzigingen aan SkillQuest',
    subtitle:
      'Wat er is veranderd in de app en op de website, met het nieuwste bovenaan.'
  },
  de: {
    metaTitle: 'Neuigkeiten | SkillQuest Changelog',
    metaDescription:
      'Sieh dir an, was in der SkillQuest-App und auf skill-quest.app neu ist. Die neuesten Änderungen stehen oben.',
    eyebrow: 'Neuigkeiten',
    heading: 'Aktuelle Änderungen an SkillQuest',
    subtitle:
      'Was sich in der App und auf der Website geändert hat, das Neueste zuerst.'
  },
  fr: {
    metaTitle: 'Nouveautés | Changelog SkillQuest',
    metaDescription:
      "Découvre les nouveautés de l’app SkillQuest et du site skill-quest.app, avec les changements les plus récents en premier.",
    eyebrow: 'Nouveautés',
    heading: 'Changements récents sur SkillQuest',
    subtitle:
      "Ce qui a changé dans l’app et sur le site, du plus récent au plus ancien."
  },
  es: {
    metaTitle: 'Novedades | Changelog de SkillQuest',
    metaDescription:
      'Descubre las novedades de la app SkillQuest y de skill-quest.app, con los cambios más recientes primero.',
    eyebrow: 'Novedades',
    heading: 'Cambios recientes en SkillQuest',
    subtitle:
      'Lo que ha cambiado en la app y en el sitio web, con lo más reciente primero.'
  },
  it: {
    metaTitle: 'Novità | Changelog di SkillQuest',
    metaDescription:
      "Scopri le novità dell’app SkillQuest e di skill-quest.app, a partire dalle più recenti.",
    eyebrow: 'Novità',
    heading: 'Modifiche recenti a SkillQuest',
    subtitle:
      "Cosa è cambiato nell’app e sul sito, a partire dalle novità più recenti."
  }
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const safeLocale: Locale = isLocale(locale) ? locale : routing.defaultLocale;
  const copy = copyByLocale[safeLocale] ?? copyByLocale.en;

  return createPageMetadata({
    locale: safeLocale,
    path: '/changelog',
    title: copy.metaTitle,
    description: copy.metaDescription
  });
}

function formatDate(dateIso: string, locale: string) {
  try {
    return new Intl.DateTimeFormat(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(new Date(`${dateIso}T00:00:00Z`));
  } catch {
    return dateIso;
  }
}

export default async function ChangelogPage({
  params
}: {
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;
  const safeLocale: Locale = isLocale(locale) ? locale : routing.defaultLocale;
  const copy = copyByLocale[safeLocale] ?? copyByLocale.en;
  const entries = getChangelogEntries(safeLocale);

  return (
    <>
      <main className="theme-page pt-20">
        <section className="theme-hero-band section-hero text-white">
          <div className="container-custom">
            <div className="mx-auto max-w-3xl text-center">
              <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary-200">
                {copy.eyebrow}
              </p>
              <h1 className="font-display text-display text-balance">
                {copy.heading}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-gray-200">
                {copy.subtitle}
              </p>
            </div>
          </div>
        </section>

        <section className="section-standard">
          <div className="container-custom">
            <ol className="mx-auto max-w-3xl space-y-6">
              {entries.map((entry, index) => (
                <li
                  key={`${entry.date}-${entry.title}-${index}`}
                  className="border-t pt-6" style={{borderColor: 'var(--sq-border)'}}
                >
                  <time
                    dateTime={entry.date}
                    className="text-sm font-semibold uppercase tracking-wide theme-eyebrow"
                  >
                    {formatDate(entry.date, safeLocale)}
                  </time>
                  <h2 className="mt-2 font-display text-xl font-bold theme-title md:text-2xl">
                    {entry.title}
                  </h2>
                  <p className="mt-3 leading-relaxed theme-copy">
                    {entry.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
