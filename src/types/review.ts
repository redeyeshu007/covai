export interface GoogleReviewItem {
  id: string;
  authorName: string;
  authorInitials: string;
  avatarColor?: string;
  authorPhotoUrl?: string;
  rating: number | null;
  text: string;
  relativeTimeDescription?: string;
  reviewUrl?: string;
  isPlaceholder?: boolean;
}

export interface GoogleBusinessSummary {
  businessName: string;
  averageRating: number | null;
  totalReviewCount: number | null;
  reviewSubmissionUrl?: string;
  businessProfileUrl?: string;
  isVerifiedDataLoaded: boolean;
}

export interface GoogleReviewsResponse {
  summary: GoogleBusinessSummary;
  reviews: GoogleReviewItem[];
  source: 'api' | 'placeholder';
}
