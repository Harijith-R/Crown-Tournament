import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, Trophy, X } from 'lucide-react';
import {
  ADDITIONAL_FINALIST_CREDITS,
  PODIUM_PHOTOS,
  type PodiumPhotoEntry,
} from '../data/podiumPhotos';

interface PodiumPhotoFrameProps {
  photo: PodiumPhotoEntry;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function PodiumPhotoFrame({
  photo,
  className = '',
  imgClassName = '',
  priority = false,
}: PodiumPhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#1C1810] via-[#121212] to-[#0B0B0B] p-4 text-center ${className}`}
      >
        <Trophy className="h-6 w-6 text-[#D4AF37]" aria-hidden="true" />
        <p className="mt-2 font-display text-sm font-semibold text-[#F5D77A]">
          {photo.pairName}
        </p>
        <p className="mt-0.5 text-[11px] text-[#A1A1A1]">
          {photo.categoryLabel} · {photo.placement}
        </p>
      </div>
    );
  }

  return (
    <img
      src={photo.imageUrl}
      alt={photo.alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={`h-full w-full ${photo.objectPositionClass} ${imgClassName}`}
    />
  );
}

interface PodiumPhotoLightboxProps {
  photo: PodiumPhotoEntry | null;
  onClose: () => void;
}

export function PodiumPhotoLightbox({ photo, onClose }: PodiumPhotoLightboxProps) {
  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [photo, onClose]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${photo.categoryLabel} ${photo.placement}: ${photo.pairName}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="surface-panel-gold relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#111111] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="text-xs font-semibold tracking-[0.14em]">
                  <span className={photo.categoryTextClass}>
                    {photo.categoryLabel.toUpperCase()}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-white/30">
                    ·
                  </span>
                  <span className="text-[#F5D77A]">{photo.placement.toUpperCase()}</span>
                </p>
                <p className="mt-0.5 truncate font-display text-base font-bold text-white sm:text-lg">
                  {photo.pairName}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close photo preview"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-white/15 bg-white/[0.04] text-[#D0D0D0] transition-colors hover:border-[#D4AF37]/60 hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center bg-[#070707] p-3 sm:p-5">
              <PodiumPhotoFrame
                photo={photo}
                priority
                imgClassName="max-h-[68vh] w-auto max-w-full object-contain rounded-sm"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#111111] px-4 py-3 text-xs text-[#A1A1A1] sm:px-5">
              <span>
                Final vs <strong className="font-medium text-white">{photo.opponentName}</strong>
              </span>
              <span className="font-mono-data font-semibold text-[#F5D77A] tabular-nums">
                Score: {photo.scoreLabel}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface PodiumGalleryProps {
  variant: 'full' | 'compact';
}

export function PodiumGallery({ variant }: PodiumGalleryProps) {
  const [activePhoto, setActivePhoto] = useState<PodiumPhotoEntry | null>(null);

  if (variant === 'compact') {
    return (
      <section aria-label="Winners and Runners-Up Podium Gallery" className="mt-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h2 className="font-display text-sm font-bold tracking-[0.14em] text-[#F5D77A]">
            WINNERS &amp; RUNNERS-UP GALLERY
          </h2>
          <span className="text-xs text-[#A1A1A1]">
            Click any ceremony photo to view full frame
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {PODIUM_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              aria-label={`Open podium photo for ${photo.pairName} (${photo.categoryLabel} ${photo.placement})`}
              className="group surface-panel overflow-hidden rounded-sm text-left transition-colors duration-200 hover:border-[#D4AF37]/55 cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#101010]">
                <PodiumPhotoFrame
                  photo={photo}
                  imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-2.5 bottom-2.5 inline-flex h-7 w-7 items-center justify-center rounded-sm bg-black/65 text-[#F5D77A] opacity-85 transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </div>
              <div className="p-3">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className={`font-semibold tracking-wider ${photo.categoryTextClass}`}>
                    {photo.categoryLabel.replace(' Category', '').toUpperCase()} · {photo.placement.toUpperCase()}
                  </span>
                  <span className="font-mono-data text-[#D0D0D0] tabular-nums">
                    {photo.scoreLabel}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm font-semibold text-white">
                  {photo.pairName}
                </p>
              </div>
            </button>
          ))}
        </div>

        <PodiumPhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
      </section>
    );
  }

  return (
    <section
      id="gallery"
      className="scroll-mt-20 border-t border-white/10 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.22em] text-[#D4AF37]">
              AWARDS CEREMONY · 13 DECEMBER 2026
            </p>
            <h2 className="mt-3 font-display text-balance text-3xl font-bold leading-tight tracking-[0.04em] text-white sm:text-4xl">
              WINNERS &amp; RUNNERS-UP GALLERY
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A1A1A1] sm:text-base">
            Official podium moments from Muthooth Badminton Academy. Select any photograph to view full screen.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {PODIUM_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setActivePhoto(photo)}
              aria-label={`View full photo of ${photo.pairName} (${photo.categoryLabel} ${photo.placement})`}
              className="group surface-panel-gold overflow-hidden rounded-sm text-left transition-colors duration-200 hover:border-[#D4AF37]/65 cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0E0E0E]">
                <PodiumPhotoFrame
                  photo={photo}
                  imgClassName="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-black/70 text-[#F5D77A] opacity-90 transition-opacity group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 p-5 sm:p-6">
                <div className="min-w-0">
                  <p className="text-xs font-semibold tracking-[0.14em]">
                    <span className={photo.categoryTextClass}>
                      {photo.categoryLabel.toUpperCase()}
                    </span>
                    <span aria-hidden="true" className="mx-2 text-white/30">
                      ·
                    </span>
                    <span className="text-[#F5D77A]">{photo.placement.toUpperCase()}</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold tracking-[0.04em] text-white sm:text-2xl">
                    {photo.pairName}
                  </h3>
                  <p className="mt-1 text-xs text-[#A1A1A1]">
                    Final vs {photo.opponentName}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="text-[11px] tracking-[0.12em] text-[#A1A1A1]">FINAL SCORE</p>
                  <p className="mt-1 font-mono-data text-base font-bold text-[#F5D77A] tabular-nums">
                    {photo.scoreLabel}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-xs text-[#A1A1A1]">
          <span className="font-semibold tracking-[0.12em] text-[#D4AF37]">
            FINALS RUNNERS-UP HONOR ROLL
          </span>
          {ADDITIONAL_FINALIST_CREDITS.map((credit) => (
            <span key={credit.pairName}>
              <strong className="font-medium text-white">{credit.pairName}</strong>{' '}
              ({credit.categoryLabel} · <span className="font-mono-data tabular-nums">{credit.scoreLabel}</span>)
            </span>
          ))}
        </div>
      </div>

      <PodiumPhotoLightbox photo={activePhoto} onClose={() => setActivePhoto(null)} />
    </section>
  );
}
