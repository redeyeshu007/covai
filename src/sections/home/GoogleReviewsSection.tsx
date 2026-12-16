import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ExternalLink, Info } from 'lucide-react';
import { GoogleGIcon, GoogleStarRating, GoogleWordmark } from '@/components/ui/GoogleBrandIcon';
import { DEFAULT_GOOGLE_BUSINESS_SUMMARY, GOOGLE_REVIEWS_DATA } from '@/data/googleReviews';
import { fetchGoogleReviews } from '@/services/googleReviewsService';
import type { GoogleBusinessSummary, GoogleReviewItem } from '@/types/review';
import { cn } from '@/utils/cn';
import covaiMark from '@/assets/covai-mark.png';
import './GoogleReviewsSection.css';

const REVIEW_PREVIEW_CHAR_LIMIT = 145;
const MARQUEE_DURATION_MS = 42000;

interface ReviewCardProps {
  review: GoogleReviewItem;
  isExpanded: boolean;
  onToggleExpand: (id: string) => void;
  ariaHidden?: boolean;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  review,
  isExpanded,
  onToggleExpand,
  ariaHidden = false,
}) => {
  const isLongReview = review.text.length > REVIEW_PREVIEW_CHAR_LIMIT;
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article
      aria-hidden={ariaHidden || undefined}
      className="h-full min-h-[268px] sm:min-h-[280px] flex flex-col justify-between rounded-[14px] bg-[#022648]/85 border border-white/15 hover:border-white/30 p-5 sm:p-6 transition-colors duration-200 select-none"
    >
      <div>
        {/* Card Header: Reviewer Avatar + Name + Google Icon */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            {review.authorPhotoUrl && !imageFailed ? (
              <img
                src={review.authorPhotoUrl}
                alt={ariaHidden ? '' : `${review.authorName} profile`}
                onError={() => setImageFailed(true)}
                className="w-11 h-11 rounded-full object-cover border border-white/25 shrink-0"
                loading="lazy"
              />
            ) : (
              <div
                className="w-11 h-11 rounded-full border border-white/20 text-white font-bold text-sm flex items-center justify-center shrink-0 tracking-wide font-sans"
                style={{ backgroundColor: review.avatarColor || '#011D38' }}
                aria-hidden="true"
              >
                {review.authorInitials}
              </div>
            )}

            <div className="min-w-0 text-left">
              <h3 className="text-white font-semibold text-[15px] sm:text-base leading-snug truncate font-sans">
                {review.authorName}
              </h3>
              <div className="flex items-center gap-1.5 text-xs text-white/65 font-sans mt-0.5">
                <span>{review.isPlaceholder ? 'Development Placeholder' : 'Google Review'}</span>
                {review.relativeTimeDescription && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{review.relativeTimeDescription}</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Official Google Indicator Top-Right */}
          <span
            className="w-7 h-7 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs"
            title="Google Reviews"
          >
            <GoogleGIcon className="w-4 h-4" />
          </span>
        </div>

        {/* Star Rating Row */}
        <div className="flex items-center gap-2 mb-3.5">
          <GoogleStarRating rating={review.rating} size="sm" />
          {review.isPlaceholder && (
            <span className="text-[11px] uppercase tracking-wider font-semibold text-[#FDE68A]/90 bg-white/10 border border-white/15 rounded-full px-2 py-0.5">
              Sample Slot
            </span>
          )}
        </div>

        {/* Review Copy */}
        <p
          className={cn(
            'text-[#F3F4F6]/90 text-sm sm:text-[14.5px] leading-relaxed text-left font-sans',
            !isExpanded && isLongReview && 'line-clamp-4'
          )}
        >
          {review.text}
        </p>
      </div>

      {/* Card Footer: Read more + Optional Direct Google Review Link */}
      <div className="pt-4 mt-2 flex items-center justify-between gap-3">
        {isLongReview ? (
          <button
            type="button"
            tabIndex={ariaHidden ? -1 : 0}
            onClick={() => onToggleExpand(review.id)}
            aria-expanded={isExpanded}
            className="text-xs sm:text-[13px] font-medium text-[#F5B82E] hover:text-[#FDE68A] underline-offset-4 hover:underline transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-xs cursor-pointer"
          >
            {isExpanded ? 'Show less' : 'Read more'}
          </button>
        ) : (
          <span className="text-xs text-white/55 font-sans">
            {review.isPlaceholder ? 'Awaiting verified feed' : 'Verified Google Review'}
          </span>
        )}

        {review.reviewUrl && (
          <a
            href={review.reviewUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={ariaHidden ? -1 : 0}
            className="inline-flex items-center gap-1 text-xs font-medium text-white/80 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-xs"
            aria-label={`View ${review.authorName}'s review on Google`}
          >
            <span>View</span>
            <ExternalLink className="w-3 h-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
};

export const GoogleReviewsSection: React.FC = () => {
  const [summary, setSummary] = useState<GoogleBusinessSummary>(DEFAULT_GOOGLE_BUSINESS_SUMMARY);
  const [reviews, setReviews] = useState<GoogleReviewItem[]>(GOOGLE_REVIEWS_DATA);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [isDragging, setIsDragging] = useState(false);
  const [reducedMotionIndex, setReducedMotionIndex] = useState(0);
  const [configNotice, setConfigNotice] = useState<'review' | 'profile' | null>(null);

  const nudgeRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    deltaX: number;
    lockedHorizontal: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    deltaX: 0,
    lockedHorizontal: false,
  });

  useEffect(() => {
    const controller = new AbortController();
    fetchGoogleReviews(controller.signal).then(data => {
      if (!controller.signal.aborted) {
        setSummary(data.summary);
        setReviews(data.reviews);
      }
    });
    return () => controller.abort();
  }, []);

  const hasExpandedCard = Object.values(expandedIds).some(Boolean);

  const handleToggleExpand = useCallback((id: string) => {
    setExpandedIds(prev => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const getCardStepWidth = useCallback((): number => {
    const firstSlot = trackRef.current?.firstElementChild as HTMLElement | null;
    if (!firstSlot) return 360;
    const styles = window.getComputedStyle(firstSlot);
    const marginRight = parseFloat(styles.marginRight) || 0;
    return firstSlot.getBoundingClientRect().width + marginRight;
  }, []);

  const animateNudgeToZero = useCallback((initialOffsetPx: number) => {
    const nudgeEl = nudgeRef.current;
    if (!nudgeEl) return;

    nudgeEl.style.transition = 'none';
    nudgeEl.style.transform = `translate3d(${initialOffsetPx}px, 0, 0)`;

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (!nudgeRef.current) return;
        nudgeRef.current.style.transition = 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)';
        nudgeRef.current.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }, []);

  const stepCarousel = useCallback(
    (direction: 'prev' | 'next', dragOffsetPx = 0) => {
      const stepPx = getCardStepWidth();
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const trackEl = trackRef.current;
      const runningAnimation = trackEl?.getAnimations()?.[0];

      if (prefersReducedMotion || !runningAnimation) {
        setReducedMotionIndex(prev => {
          const nextIdx =
            direction === 'next'
              ? (prev + 1) % reviews.length
              : (prev - 1 + reviews.length) % reviews.length;
          if (nudgeRef.current) {
            nudgeRef.current.style.transition = 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1)';
            nudgeRef.current.style.transform = `translate3d(-${nextIdx * stepPx}px, 0, 0)`;
          }
          return nextIdx;
        });
        return;
      }

      const computedTiming = runningAnimation.effect?.getComputedTiming();
      const durationMs =
        typeof computedTiming?.duration === 'number' && computedTiming.duration > 0
          ? computedTiming.duration
          : MARQUEE_DURATION_MS;
      const stepMs = durationMs / Math.max(1, reviews.length);
      const currentTime = Number(runningAnimation.currentTime ?? 0);

      if (direction === 'next') {
        runningAnimation.currentTime = (currentTime + stepMs) % durationMs;
        animateNudgeToZero(stepPx + dragOffsetPx);
      } else {
        runningAnimation.currentTime =
          (((currentTime - stepMs) % durationMs) + durationMs) % durationMs;
        animateNudgeToZero(-stepPx + dragOffsetPx);
      }
    },
    [animateNudgeToZero, getCardStepWidth, reviews.length]
  );

  // Keep reduced-motion offset synchronized on resize
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReducedMotion || !nudgeRef.current) return;
    const stepPx = getCardStepWidth();
    nudgeRef.current.style.transform = `translate3d(-${reducedMotionIndex * stepPx}px, 0, 0)`;
  }, [getCardStepWidth, reducedMotionIndex]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest('button, a')) return;

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      deltaX: 0,
      lockedHorizontal: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (!drag.lockedHorizontal) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        drag.active = false;
        setIsDragging(false);
        return;
      }
      drag.lockedHorizontal = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unsupported
      }
    }

    drag.deltaX = dx;
    if (nudgeRef.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nudgeRef.current.style.transition = 'none';
      nudgeRef.current.style.transform = `translate3d(${dx}px, 0, 0)`;
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStateRef.current;
    if (!drag.active || drag.pointerId !== e.pointerId) return;

    const dx = drag.deltaX;
    const wasHorizontal = drag.lockedHorizontal;
    drag.active = false;
    drag.pointerId = null;
    drag.deltaX = 0;
    drag.lockedHorizontal = false;
    setIsDragging(false);

    if (!wasHorizontal) return;

    if (Math.abs(dx) > 45) {
      stepCarousel(dx < 0 ? 'next' : 'prev', dx);
    } else if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      animateNudgeToZero(dx);
    }
  };

  const duplicatedReviews = [...reviews, ...reviews];
  const hasVerifiedRating =
    summary.isVerifiedDataLoaded &&
    summary.averageRating !== null &&
    summary.totalReviewCount !== null;

  return (
    <section
      id="google-reviews"
      aria-labelledby="google-reviews-heading"
      className="w-full bg-[#033767] text-white py-16 sm:py-20 md:py-24 border-t border-white/15 overflow-x-clip"
    >
      <div className="w-full max-w-[1260px] mx-auto px-4 sm:px-6 md:px-8 lg:px-10">
        {/* Top Section Heading */}
        <div className="w-full mb-10 sm:mb-12 md:mb-14 text-left">
          <h2
            id="google-reviews-heading"
            className="text-[26px] sm:text-[32px] md:text-[38px] lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.12] font-sans sm:whitespace-nowrap"
          >
            What Our Customers Say on <GoogleWordmark size="heading" />
          </h2>
          <p className="mt-3.5 text-[#E5E7EB] text-base sm:text-[17px] leading-relaxed max-w-4xl font-sans">
            Discover customer feedback about their experience with Covai Airconditioners and our
            cooling solutions.
          </p>
        </div>

        {/* Two-Column Desktop Composition: Left ~32% | Right ~68% */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-9">
          {/* LEFT COLUMN — Fixed Business Review Summary Panel (Unboxed with Right Divider) */}
          <aside
            aria-label="Covai Airconditioners Google Review Summary"
            className="w-full lg:w-[32%] lg:shrink-0 lg:border-r lg:border-white/15 lg:pr-8 pb-6 lg:pb-0 border-b lg:border-b-0 border-white/15 flex flex-col justify-between text-left"
          >
            <div>
              {/* A. Preserved Covai Airconditioners Logo Identity */}
              <div className="pb-5 border-b border-white/15 flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shrink-0 shadow-xs select-none p-2">
                  <img
                    src={covaiMark}
                    alt="Covai Airconditioners Logo"
                    className="w-full h-full object-contain"
                    loading="lazy"
                  />
                </div>
                <p className="text-[17px] sm:text-[18px] font-semibold uppercase tracking-[0.04em] text-white font-sans leading-snug">
                  {summary.businessName}
                </p>
              </div>

              {/* B. Google Rating / Neutral Customer Reviews State */}
              <div className="py-5">
                {hasVerifiedRating && summary.averageRating !== null ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-3">
                      <GoogleStarRating rating={summary.averageRating} size="md" />
                      <span className="text-lg font-bold text-white leading-none font-sans">
                        {summary.averageRating.toFixed(1)}
                      </span>
                    </div>
                    <p className="text-[15px] text-white/95 font-medium font-sans">
                      Based on <span className="font-semibold">{summary.totalReviewCount}</span>{' '}
                      Google Reviews
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#FDE68A] font-sans">
                      Customer Reviews
                    </p>
                    <p className="text-[15px] font-medium text-white/95 font-sans">
                      Based on Google Reviews
                    </p>
                  </div>
                )}

                <div className="mt-2.5 flex items-center gap-1.5 text-xs text-white/75 font-sans">
                  <span>Powered by</span>
                  <GoogleWordmark />
                </div>
              </div>
            </div>

            {/* C & D. Review Us + Business Profile Actions */}
            <div className="pt-1 flex flex-col gap-3">
              {summary.reviewSubmissionUrl ? (
                <a
                  href={summary.reviewSubmissionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-[8px] bg-[#1A73E8] hover:bg-[#1665D8] active:scale-[0.99] text-white font-semibold text-sm tracking-tight transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                    <GoogleGIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>Review Us on Google</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfigNotice(prev => (prev === 'review' ? null : 'review'))}
                  aria-expanded={configNotice === 'review'}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-[8px] bg-[#1A73E8] hover:bg-[#1665D8] active:scale-[0.99] text-white font-semibold text-sm tracking-tight transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center shrink-0">
                    <GoogleGIcon className="w-3.5 h-3.5" />
                  </span>
                  <span>Review Us on Google</span>
                </button>
              )}

              {summary.businessProfileUrl ? (
                <a
                  href={summary.businessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-white/5 border border-white/25 hover:border-white/50 hover:bg-white/10 text-white font-medium text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <span>View Our Business Profile</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfigNotice(prev => (prev === 'profile' ? null : 'profile'))}
                  aria-expanded={configNotice === 'profile'}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[8px] bg-white/5 border border-white/25 hover:border-white/50 hover:bg-white/10 text-white font-medium text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
                >
                  <span>View Our Business Profile</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}

              {configNotice && (
                <div
                  role="status"
                  className="mt-1 rounded-[8px] bg-black/25 border border-white/15 p-3 text-xs text-[#E5E7EB] leading-relaxed flex items-start gap-2"
                >
                  <Info className="w-4 h-4 text-[#FDE68A] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <span>
                      {configNotice === 'review'
                        ? 'Google review link is pending verification (configure VITE_GOOGLE_REVIEW_URL).'
                        : 'Google Business Profile link is pending verification (configure VITE_GOOGLE_PROFILE_URL).'}{' '}
                    </span>
                    <Link
                      to="/contact"
                      className="font-semibold text-[#FDE68A] hover:text-white underline underline-offset-2"
                    >
                      Contact us directly
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* RIGHT COLUMN — Infinite Looping Review Carousel (~68% width) */}
          <div className="w-full lg:w-[68%] min-w-0 flex flex-col justify-between">
            {/* Carousel Top Controls Bar */}
            <div className="flex items-center justify-end gap-2.5 mb-4">
              <button
                type="button"
                onClick={() => stepCarousel('prev')}
                aria-label="Previous customer review"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => stepCarousel('next')}
                aria-label="Next customer review"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Viewport & Infinite CSS Loop Track */}
            <div
              className="google-reviews-viewport flex-1"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              aria-roledescription="carousel"
              aria-label="Google Customer Reviews"
            >
              <div ref={nudgeRef} className="google-reviews-nudge h-full">
                <div
                  ref={trackRef}
                  data-paused={isDragging || hasExpandedCard ? 'true' : 'false'}
                  className="google-reviews-track h-full"
                >
                  {duplicatedReviews.map((review, index) => {
                    const isDuplicate = index >= reviews.length;
                    return (
                      <div key={`${review.id}-${index}`} className="google-review-card-slot">
                        <ReviewCard
                          review={review}
                          isExpanded={Boolean(expandedIds[review.id])}
                          onToggleExpand={handleToggleExpand}
                          ariaHidden={isDuplicate}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GoogleReviewsSection;
