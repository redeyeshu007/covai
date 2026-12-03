import { DEFAULT_GOOGLE_BUSINESS_SUMMARY, GOOGLE_REVIEWS_DATA } from '@/data/googleReviews';
import type {
  GoogleBusinessSummary,
  GoogleReviewItem,
  GoogleReviewsResponse,
} from '@/types/review';

interface ApiReviewPayload {
  id?: string;
  authorName?: string;
  authorPhotoUrl?: string;
  rating?: number;
  text?: string;
  relativeTimeDescription?: string;
  reviewUrl?: string;
}

interface ApiResponsePayload {
  businessName?: string;
  averageRating?: number;
  totalReviewCount?: number;
  reviewSubmissionUrl?: string;
  businessProfileUrl?: string;
  reviews?: ApiReviewPayload[];
}

function deriveInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'G';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function normalizeReviews(items: ApiReviewPayload[] | undefined): GoogleReviewItem[] {
  if (!Array.isArray(items)) return [];

  return items
    .filter(item => Boolean(item?.authorName && item?.text))
    .map((item, idx) => {
      const authorName = String(item.authorName).trim();
      const rawRating = typeof item.rating === 'number' ? item.rating : null;
      const clampedRating =
        rawRating !== null && Number.isFinite(rawRating)
          ? Math.min(5, Math.max(1, rawRating))
          : null;

      return {
        id: item.id?.trim() || `google-review-${idx}`,
        authorName,
        authorInitials: deriveInitials(authorName),
        authorPhotoUrl: item.authorPhotoUrl?.trim() || undefined,
        rating: clampedRating,
        text: String(item.text).trim(),
        relativeTimeDescription: item.relativeTimeDescription?.trim() || undefined,
        reviewUrl: item.reviewUrl?.trim() || undefined,
        isPlaceholder: false,
      };
    });
}

function getDefaultReviewsResponse(): GoogleReviewsResponse {
  return {
    summary: DEFAULT_GOOGLE_BUSINESS_SUMMARY,
    reviews: GOOGLE_REVIEWS_DATA,
    source: 'placeholder',
  };
}

/**
 * Loads live Google Business Profile summary and reviews from an authorized
 * backend endpoint when VITE_GOOGLE_REVIEWS_API_URL is configured.
 * Falls back to the owner-supplied Google reviews dataset otherwise.
 */
export async function fetchGoogleReviews(signal?: AbortSignal): Promise<GoogleReviewsResponse> {
  const endpoint = import.meta.env.VITE_GOOGLE_REVIEWS_API_URL?.trim();
  const placeId = import.meta.env.VITE_GOOGLE_PLACE_ID?.trim();

  if (!endpoint) {
    return getDefaultReviewsResponse();
  }

  try {
    const url = new URL(endpoint, window.location.origin);
    if (placeId && !url.searchParams.has('placeId')) {
      url.searchParams.set('placeId', placeId);
    }

    const response = await fetch(url.toString(), {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    });

    if (!response.ok) {
      return getDefaultReviewsResponse();
    }

    const payload = (await response.json()) as ApiResponsePayload;
    const reviews = normalizeReviews(payload.reviews);

    if (reviews.length === 0) {
      return getDefaultReviewsResponse();
    }

    const hasValidRating =
      typeof payload.averageRating === 'number' &&
      Number.isFinite(payload.averageRating) &&
      payload.averageRating > 0;
    const hasValidCount =
      typeof payload.totalReviewCount === 'number' &&
      Number.isFinite(payload.totalReviewCount) &&
      payload.totalReviewCount > 0;

    const summary: GoogleBusinessSummary = {
      businessName: payload.businessName?.trim() || DEFAULT_GOOGLE_BUSINESS_SUMMARY.businessName,
      averageRating: hasValidRating ? Number(payload.averageRating) : null,
      totalReviewCount: hasValidCount ? Math.round(Number(payload.totalReviewCount)) : null,
      reviewSubmissionUrl:
        payload.reviewSubmissionUrl?.trim() || DEFAULT_GOOGLE_BUSINESS_SUMMARY.reviewSubmissionUrl,
      businessProfileUrl:
        payload.businessProfileUrl?.trim() || DEFAULT_GOOGLE_BUSINESS_SUMMARY.businessProfileUrl,
      isVerifiedDataLoaded: true,
    };

    return {
      summary,
      reviews,
      source: 'api',
    };
  } catch {
    return getDefaultReviewsResponse();
  }
}
