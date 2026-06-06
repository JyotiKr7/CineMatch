/**
 * CineMatch AI Shared Types File
 */

export interface Movie {
  id: string;
  title: string;
  description: string;
  poster: string;
  backdrop: string;
  trailerUrl: string; // YouTube or mock teaser URL
  releaseYear: number;
  language: string;
  director: string;
  cast: string[];
  genres: string[];
  keywords: string[];
  averageRating: number;
  ratingCount: number;
  boxOfficePotential: number; // in Millions USD
  popularityScore: number;    // Standard relative metric
  streamingPlatforms: {
    platform: "Netflix" | "Prime Video" | "Disney+" | "JioHotstar" | "CineMatch Premium";
    available: boolean;
    priceTier: "Subscription" | "Rent" | "Free";
  }[];
  sentiment: {
    positive: number; // percentage
    neutral: number;
    negative: number;
  };
  movieSet?: string; // Optional curated playlist/set tag
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: "admin" | "user";
  preferences: {
    favoriteGenres: string[];
    preferredLanguage: string;
  };
}

export interface Rating {
  id: string;
  movieId: string;
  userId: string;
  username: string;
  rating: number; // 1-5 Stars
  reviewText: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  timestamp: string; // ISO String
}

export interface ViewingHistory {
  id: string;
  userId: string;
  movieId: string;
  watchTimeMinutes: number;
  completionRate: number; // 0.0 - 1.0 (e.g., 0.85 = 85% watched)
  watchedAt: string;
}

export interface UserCluster {
  userId: string;
  clusterId: number;
  coordinates: [number, number]; // 2D Projection (e.g., PCA of genre dimensions)
  dominantGenre: string;
}

export interface RecommendationExplanation {
  movieId: string;
  confidenceScore: number; // 0-100
  reason: string;
  factors: { name: string; weight: number }[]; // Feature Importance
}
