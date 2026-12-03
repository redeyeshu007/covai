import type { GoogleBusinessSummary, GoogleReviewItem } from '@/types/review';

/**
 * Public Google Business Profile configuration supplied via build-time
 * Vite environment variables, defaulting to the verified Covai Airconditioners
 * Google Business Profile link provided by the owner.
 */
const VERIFIED_GOOGLE_SHARE_URL = 'https://share.google/Womh1PjRvTUlGWvKd';

const envReviewUrl = import.meta.env.VITE_GOOGLE_REVIEW_URL?.trim();
const envProfileUrl = import.meta.env.VITE_GOOGLE_PROFILE_URL?.trim();

export const DEFAULT_GOOGLE_BUSINESS_SUMMARY: GoogleBusinessSummary = {
  businessName: 'COVAI AIRCONDITIONERS',
  averageRating: null,
  totalReviewCount: null,
  reviewSubmissionUrl: envReviewUrl || VERIFIED_GOOGLE_SHARE_URL,
  businessProfileUrl: envProfileUrl || VERIFIED_GOOGLE_SHARE_URL,
  isVerifiedDataLoaded: false,
};

/**
 * Authentic Google customer reviews supplied from the Covai Airconditioners
 * Google Business Profile screenshots.
 */
export const GOOGLE_REVIEWS_DATA: GoogleReviewItem[] = [
  {
    id: 'google-review-pooja-niharika',
    authorName: 'Pooja Niharika0508',
    authorInitials: 'P',
    avatarColor: '#7E57C2',
    rating: 5,
    text: 'I had a very good experience. The service was excellent, and the person was very humble and professional. The work was done neatly and cleanly, and their response was quick and helpful. I am very satisfied with the service and would definitely recommend them.',
    relativeTimeDescription: 'a year ago',
    reviewUrl: VERIFIED_GOOGLE_SHARE_URL,
    isPlaceholder: false,
  },
  {
    id: 'google-review-maruthamalayan-tiles',
    authorName: 'MARUTHAMALAYAN TILES AND SANITARY WARES',
    authorInitials: 'MT',
    avatarColor: '#00897B',
    rating: 5,
    text: 'Immediate response from the team.Very friendly and convenient serviceperson.',
    relativeTimeDescription: 'a year ago',
    reviewUrl: VERIFIED_GOOGLE_SHARE_URL,
    isPlaceholder: false,
  },
  {
    id: 'google-review-neethu-u',
    authorName: 'Neethu U',
    authorInitials: 'N',
    avatarColor: '#C2185B',
    rating: 5,
    text: 'Thank you for ur good products...and excellent service works',
    relativeTimeDescription: '2 years ago',
    reviewUrl: VERIFIED_GOOGLE_SHARE_URL,
    isPlaceholder: false,
  },
  {
    id: 'google-review-shivaani-senthil-kumar',
    authorName: 'Shivaani Senthil Kumar',
    authorInitials: 'SS',
    avatarColor: '#1E88E5',
    rating: 5,
    text: 'Their service was excellent and their AC is very good. Worth it 👍',
    relativeTimeDescription: '2 years ago',
    reviewUrl: VERIFIED_GOOGLE_SHARE_URL,
    isPlaceholder: false,
  },
  {
    id: 'google-review-karthik-s',
    authorName: 'Karthik S',
    authorInitials: 'KS',
    avatarColor: '#5D4037',
    rating: 5,
    text: 'I bought 2 ACs from them. Excellent service and support',
    relativeTimeDescription: '2 years ago',
    reviewUrl: VERIFIED_GOOGLE_SHARE_URL,
    isPlaceholder: false,
  },
];
