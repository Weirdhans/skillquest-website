'use client';

import {useEffect, useRef, useState} from 'react';
import Image from 'next/image';
import SubscriptionLabel from '@/components/SubscriptionLabel';
import {
  screenshotNames,
  screenshotPath,
  type Locale,
  type MarketingCopy
} from '@/lib/marketing';
import {usePrefersReducedMotion} from '@/lib/use-prefers-reduced-motion';

// The phone stays pinned while the captions scroll past it, and the screen
// changes to match the caption you are reading. The captions are the product
// loop in order (pick a skill, focus, earn XP, review, family, personalise),
// so the section tells that loop instead of listing it. A screen that needs a
// subscription says so under its caption.
//
// Uses the screenshots that already ship for all six locales. No new assets.
//
// Tracking is an IntersectionObserver over one sentinel per step rather than a
// scroll-progress hook: it reports which step is actually centred in the
// viewport, and it does not depend on scroll-event timing.

const STEP_VH = 58;

export default function ProductScrollTour({
  locale,
  captions,
  labels,
  heading,
  body
}: {
  locale: Locale;
  captions: readonly string[];
  labels: MarketingCopy['product']['subscriptionLabels'];
  heading: string;
  body: string;
}) {
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [active, setActive] = useState(0);
  const reduce = usePrefersReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const nodes = stepRefs.current.filter(Boolean) as HTMLLIElement[];
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number((entry.target as HTMLElement).dataset.step);
          if (!Number.isNaN(idx)) setActive((prev) => (prev === idx ? prev : idx));
        }
      },
      {
        // A band across the middle of the viewport: the step crossing it is the
        // one the reader is on. Deliberately NOT '-50% 0px -50% 0px' - that
        // collapses the root to zero height, the intersection rect is then empty,
        // and isIntersecting never becomes true. Keep a real band.
        rootMargin: '-45% 0px -45% 0px',
        threshold: 0
      }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <section className="section-standard">
      <div className="container-custom">
        <div className="max-w-3xl">
          <h2 className="font-display text-section text-balance theme-title">
            {heading}
          </h2>
          <p className="mt-4 max-w-2xl text-lead theme-copy">{body}</p>
        </div>

        {/* Small screens and reduced motion get a plain stacked list. Pinning a
            phone beside text does not survive a 375px viewport, and a
            scroll-driven swap is what reduced-motion users asked us not to do. */}
        <div
          className={`mt-12 grid gap-12 sm:grid-cols-2 ${reduce ? '' : 'lg:hidden'}`}
        >
          {screenshotNames.map((name, i) => (
            <figure key={name} className="mx-auto w-full max-w-[300px]">
              <div
                className="overflow-hidden rounded-2xl border"
                style={{borderColor: 'var(--sq-border)'}}
              >
                <Image
                  src={screenshotPath(locale, name)}
                  alt={captions[i] ?? ''}
                  width={604}
                  height={1272}
                  className="h-auto w-full"
                  sizes="300px"
                />
              </div>
              <figcaption className="mt-4 font-display text-subsection theme-title">
                {captions[i]}
                <SubscriptionLabel name={name} labels={labels} />
              </figcaption>
            </figure>
          ))}
        </div>

        {reduce ? null : (
          <div className="relative mt-16 hidden lg:block">
            <div className="grid grid-cols-[1fr_420px] gap-16">
              {/* Steps. Each is a full step-height block so it can be observed. */}
              <ol>
                {captions.map((caption, i) => (
                  <li
                    key={caption}
                    data-step={i}
                    aria-current={i === active ? 'step' : undefined}
                    ref={(el) => {
                      stepRefs.current[i] = el;
                    }}
                    className="flex items-center"
                    style={{height: `${STEP_VH}vh`}}
                  >
                    <div className="flex items-baseline gap-5">
                      <span
                        className={`nums text-sm theme-muted-strong ${
                          i === active ? 'underline decoration-2 underline-offset-8' : ''
                        }`}
                        aria-hidden
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span
                        className="font-display text-balance theme-title"
                        style={{fontSize: 'clamp(1.75rem, 2.6vw, 2.5rem)'}}
                      >
                        {caption}
                        <SubscriptionLabel name={screenshotNames[i]} labels={labels} />
                      </span>
                    </div>
                  </li>
                ))}
              </ol>

              {/* Phone pins for the whole column. All screens are stacked; only
                  the active one is opaque. */}
              <div className="relative">
                <div className="sticky top-0 flex h-[100dvh] items-center">
                  <div className="relative mx-auto aspect-[604/1272] w-[300px]">
                    <div
                      aria-hidden
                      className="absolute -inset-10 rounded-full blur-3xl"
                      style={{
                        background:
                          'color-mix(in srgb, var(--sq-brand) 22%, transparent)'
                      }}
                    />
                    <div
                      className="relative h-full w-full overflow-hidden rounded-[2rem] border shadow-2xl"
                      style={{borderColor: 'var(--sq-border-strong)'}}
                    >
                      {screenshotNames.map((name, i) => (
                        <Image
                          key={name}
                          src={screenshotPath(locale, name)}
                          alt={i === active ? (captions[i] ?? '') : ''}
                          fill
                          className="object-cover object-top transition-opacity duration-500"
                          style={{opacity: i === active ? 1 : 0}}
                          sizes="300px"
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
