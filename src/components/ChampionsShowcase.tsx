import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Maximize2, Trophy } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { OFFICIAL_PAIRS } from '../data/pairs';
import { OFFICIAL_FIXTURES } from '../data/fixtures';
import { OFFICIAL_RESULTS } from '../data/results';
import { CHAMPION_PHOTO_BY_CATEGORY, type PodiumPhotoEntry } from '../data/podiumPhotos';
import { getTournamentChampions } from '../engine/standings';
import { PodiumPhotoFrame, PodiumPhotoLightbox } from './PodiumGallery';

interface ChampionsShowcaseProps {
  variant: 'full' | 'compact';
}

export function ChampionsShowcase({ variant }: ChampionsShowcaseProps) {
  const [activePhoto, setActivePhoto] = useState<PodiumPhotoEntry | null>(null);

  const champions = getTournamentChampions(
    CATEGORIES,
    OFFICIAL_PAIRS,
    OFFICIAL_FIXTURES,
    OFFICIAL_RESULTS
  );

  if (champions.length === 0) {
    return null;
  }

  if (variant === 'compact') {
    return (
      <section aria-label="2026 Category Champions" className="mt-6">
        <div className="surface-panel-gold rounded-sm overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-5">
            <div className="flex items-center gap-2">
              <Trophy className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
              <h2 className="font-display text-sm font-bold tracking-[0.12em] text-[#F5D77A]">
                2026 CHAMPIONS CROWNED
              </h2>
            </div>
            <span className="font-mono-data text-xs text-[#A1A1A1]">
              Finals · 13 Dec 2026
            </span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {champions.map((item) => {
              const photo = CHAMPION_PHOTO_BY_CATEGORY[item.category.id];
              return (
                <div
                  key={item.category.id}
                  className="flex flex-col justify-between gap-3 p-4 sm:px-5 sm:py-4"
                >
                  <div className="flex items-start gap-3.5">
                    {photo && (
                      <button
                        type="button"
                        onClick={() => setActivePhoto(photo)}
                        aria-label={`View photo of ${item.championPairName}`}
                        className="group relative h-16 w-20 shrink-0 overflow-hidden rounded-sm border border-white/15 bg-[#0E0E0E] sm:h-[72px] sm:w-24 cursor-pointer"
                      >
                        <PodiumPhotoFrame
                          photo={photo}
                          imgClassName="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className={`font-semibold tracking-[0.14em] ${item.category.textClass}`}>
                          {item.category.name}
                        </span>
                        <span className="font-mono-data text-[11px] text-[#D0D0D0] tabular-nums">
                          {item.scoreDisplay}
                        </span>
                      </div>
                      <p className="mt-1 font-display text-base font-bold tracking-[0.04em] text-white sm:text-lg">
                        {item.championPairName}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-[#A1A1A1]">
                        Runner-up: {item.runnerUpPairName}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-1">
                    <Link
                      to={`/knockouts/${item.category.id}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] text-[#F5D77A] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>VIEW BRACKET</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/fixtures-results?match=${encodeURIComponent(item.fixtureId)}`}
                      className="text-xs text-[#A1A1A1] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      Final Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <PodiumPhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
      </section>
    );
  }

  return (
    <section
      id="champions"
      className="scroll-mt-20 border-t border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#D4AF37]">
              CHAMPIONS CROWNED · 13 DECEMBER 2026
            </p>
            <h2 className="mt-3 font-display text-balance text-3xl font-bold leading-tight tracking-[0.04em] text-white sm:text-4xl lg:text-5xl">
              2026 TOURNAMENT CHAMPIONS
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            Three decisive 30-point finals crowned our Blue, Orange, and Yellow Men&apos;s Doubles champions at Muthooth Badminton Academy.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {champions.map((item) => {
            const photo = CHAMPION_PHOTO_BY_CATEGORY[item.category.id];
            return (
              <article
                key={item.category.id}
                className="surface-panel-gold flex flex-col justify-between overflow-hidden rounded-sm transition-colors duration-200 hover:border-[#D4AF37]/60"
              >
                <div>
                  {photo && (
                    <button
                      type="button"
                      onClick={() => setActivePhoto(photo)}
                      aria-label={`View full photo of ${item.category.tierLabel} Champions ${item.championPairName}`}
                      className="group relative block aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#0E0E0E] cursor-pointer"
                    >
                      <PodiumPhotoFrame
                        photo={photo}
                        imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-black/70 text-[#F5D77A] opacity-90 transition-opacity group-hover:opacity-100"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </span>
                    </button>
                  )}

                  <div className="p-7 pb-0">
                    <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                      <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em]">
                        <span className={item.category.textClass}>
                          {item.category.name}
                        </span>
                        <span aria-hidden="true" className="text-white/30">
                          ·
                        </span>
                        <span className="text-[#D0D0D0]">CHAMPION</span>
                      </div>
                      <Trophy className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold tracking-[0.04em] text-[#F5D77A] sm:text-[26px]">
                      {item.championPairName}
                    </h3>

                    <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 text-sm">
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-[#A1A1A1]">Finalist</dt>
                        <dd className="text-right font-medium text-white">
                          {item.runnerUpPairName}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4">
                        <dt className="text-[#A1A1A1]">Final Score</dt>
                        <dd
                          className={`font-mono-data font-semibold tabular-nums ${
                            item.hasScore ? 'text-[#F5D77A]' : 'text-[#D0D0D0]'
                          }`}
                        >
                          {item.scoreDisplay}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="p-7 pt-6">
                  <div className="border-t border-white/10 pt-4">
                    <Link
                      to={`/knockouts/${item.category.id}`}
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#F5D77A] hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>VIEW {item.category.name} BRACKET</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <PodiumPhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </section>
  );
}
