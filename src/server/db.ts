import fs from "fs";
import path from "path";
import { Movie, Rating, ViewingHistory, User } from "../types.ts";
import { getFullSeedMovies } from "./seed_data.ts";

const DB_FILE_PATH = path.join(process.cwd(), "db_store.json");

// High-fidelity seed data representing movies 100-film catalog divided across 20 sets
const SEED_MOVIES: Movie[] = getFullSeedMovies();

const SEED_RATINGS: Rating[] = [
  {
    id: "r1",
    movieId: "1",
    userId: "u123",
    username: "john_doe",
    rating: 5,
    reviewText: "Mind-bending space exploration! The science combined with intense emotion makes this Christopher Nolan's absolute masterpiece. Hans Zimmer score is majestic.",
    sentiment: "Positive",
    timestamp: "2026-05-01T12:00:00Z"
  },
  {
    id: "r2",
    movieId: "2",
    userId: "u123",
    username: "john_doe",
    rating: 5,
    reviewText: "Incredible sequel. Visually stunning, intense worldbuilding and Zendaya/Chalamet chemistry is phenomenal. Sandworms are crazy!",
    sentiment: "Positive",
    timestamp: "2026-05-02T14:30:00Z"
  },
  {
    id: "r3",
    movieId: "3",
    userId: "u456",
    username: "sarah_k",
    rating: 4,
    reviewText: "Excellent performances. Murphy is haunting, Downey is electric. Found the political segments slightly prolonged, but the Trinity test sequence is intense.",
    sentiment: "Positive",
    timestamp: "2026-05-03T18:15:00Z"
  },
  {
    id: "r4",
    movieId: "9",
    userId: "u456",
    username: "sarah_k",
    rating: 3,
    reviewText: "Very beautiful. Pugh is stellar, but the disturbing cult rituals were too brutal and strange for my taste.",
    sentiment: "Neutral",
    timestamp: "2026-05-04T09:10:00Z"
  },
  {
    id: "r5",
    movieId: "4",
    userId: "u789",
    username: "anime_lover",
    rating: 5,
    reviewText: "The pinnacle of hand-drawn animation. Miyazaki creates a breathtaking spirit world that teaches deep respect, courage, and maturity.",
    sentiment: "Positive",
    timestamp: "2026-05-05T15:45:00Z"
  },
  {
    id: "r6",
    movieId: "8",
    userId: "u123",
    username: "john_doe",
    rating: 4,
    reviewText: "Beautiful soundtrack and nostalgia. Loved the ending, but some pacing was slow during the middle acts.",
    sentiment: "Positive",
    timestamp: "2026-05-06T11:20:00Z"
  },
  {
    id: "r7",
    movieId: "5",
    userId: "u789",
    username: "anime_lover",
    rating: 4,
    reviewText: "A dark class satire that slowly transitions into a shocking, suspenseful home invasion thriller. Perfect direction.",
    sentiment: "Positive",
    timestamp: "2026-05-07T20:30:00Z"
  }
];

const SEED_WATCHING_HISTORY: ViewingHistory[] = [
  { id: "h1", userId: "u123", movieId: "1", watchTimeMinutes: 169, completionRate: 1.0, watchedAt: "2026-05-01T11:50:00Z" },
  { id: "h2", userId: "u123", movieId: "2", watchTimeMinutes: 140, completionRate: 0.85, watchedAt: "2026-05-02T14:20:00Z" },
  { id: "h3", userId: "u123", movieId: "6", watchTimeMinutes: 152, completionRate: 1.0, watchedAt: "2026-05-10T19:00:00Z" },
  { id: "h4", userId: "u456", movieId: "3", watchTimeMinutes: 180, completionRate: 1.0, watchedAt: "2026-05-03T18:00:00Z" },
  { id: "h5", userId: "u456", movieId: "9", watchTimeMinutes: 120, completionRate: 0.80, watchedAt: "2026-05-04T08:50:00Z" },
  { id: "h6", userId: "u789", movieId: "4", watchTimeMinutes: 125, completionRate: 1.0, watchedAt: "2026-05-05T15:20:00Z" },
  { id: "h7", userId: "u789", movieId: "5", watchTimeMinutes: 132, completionRate: 1.0, watchedAt: "2026-05-07T20:10:00Z" }
];

export interface DbSchema {
  movies: Movie[];
  ratings: Rating[];
  viewingHistory: ViewingHistory[];
  watchlists: { [userId: string]: string[] }; // userId -> MovieIds
  users: User[];
  sharedRecommendations: { id: string; fromUser: string; toUser: string; movieId: string; message: string; timestamp: string }[];
}

const DEFAULT_USERS: User[] = [
  { id: "u123", username: "john_doe", email: "john@cinematch.ai", role: "user", preferences: { favoriteGenres: ["Sci-Fi", "Action", "Drama"], preferredLanguage: "English" } },
  { id: "u456", username: "sarah_k", email: "sarah@cinematch.ai", role: "user", preferences: { favoriteGenres: ["Drama", "Horror", "Romance"], preferredLanguage: "English" } },
  { id: "u789", username: "anime_lover", email: "miyazaki_fan@cinematch.ai", role: "user", preferences: { favoriteGenres: ["Animation", "Fantasy", "Drama"], preferredLanguage: "Japanese" } },
  { id: "admin", username: "admin_pinal", email: "admin@cinematch.ai", role: "admin", preferences: { favoriteGenres: ["Sci-Fi", "Drama", "Thriller"], preferredLanguage: "English" } }
];

export class DBStore {
  private data: DbSchema;

  constructor() {
    this.data = this.load();
    
    // Check if the loaded movie catalog contains duplicate poster images
    const postersSet = new Set<string>();
    let hasDuplicatePosters = false;
    for (const m of this.data.movies) {
      if (postersSet.has(m.poster)) {
        hasDuplicatePosters = true;
        break;
      }
      postersSet.add(m.poster);
    }

    if (this.data.movies.length < 50 || hasDuplicatePosters) {
      this.data = this.resetToDefault();
    }
  }

  private load(): DbSchema {
    try {
      if (fs.existsSync(DB_FILE_PATH)) {
        const raw = fs.readFileSync(DB_FILE_PATH, "utf-8");
        return JSON.parse(raw);
      }
    } catch (err) {
      console.error("Failed to load db_store.json, creating fallback", err);
    }

    const initial: DbSchema = {
      movies: SEED_MOVIES,
      ratings: SEED_RATINGS,
      viewingHistory: SEED_WATCHING_HISTORY,
      watchlists: {
        "u123": ["4", "10"],
        "u456": ["1", "8"],
        "u789": ["11"]
      },
      users: DEFAULT_USERS,
      sharedRecommendations: [
        { id: "s1", fromUser: "john_doe", toUser: "sarah_k", movieId: "1", message: "Hey, you simply MUST watch Interstellar. The scientific detail is incredible!", timestamp: "2026-05-25T11:00:00Z" }
      ]
    };
    this.saveData(initial);
    return initial;
  }

  private saveData(data: DbSchema) {
    try {
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
    } catch (err) {
      console.error("Failed to save db_store.json", err);
    }
  }

  public getMovies(): Movie[] {
    return this.data.movies;
  }

  public getRatings(): Rating[] {
    return this.data.ratings;
  }

  public getViewingHistory(): ViewingHistory[] {
    return this.data.viewingHistory;
  }

  public getWatchlist(userId: string): string[] {
    return this.data.watchlists[userId] || [];
  }

  public getUsers(): User[] {
    return this.data.users;
  }

  public getSharedRecommendations() {
    return this.data.sharedRecommendations;
  }

  public addToWatchlist(userId: string, movieId: string) {
    if (!this.data.watchlists[userId]) {
      this.data.watchlists[userId] = [];
    }
    if (!this.data.watchlists[userId].includes(movieId)) {
      this.data.watchlists[userId].push(movieId);
      this.saveData(this.data);
    }
    return this.data.watchlists[userId];
  }

  public removeFromWatchlist(userId: string, movieId: string) {
    if (this.data.watchlists[userId]) {
      this.data.watchlists[userId] = this.data.watchlists[userId].filter(id => id !== movieId);
      this.saveData(this.data);
    }
    return this.data.watchlists[userId] || [];
  }

  public addRating(rating: Omit<Rating, "id" | "timestamp">): Rating {
    const newRating: Rating = {
      ...rating,
      id: "r_" + Date.now().toString(),
      timestamp: new Date().toISOString()
    };
    this.data.ratings.push(newRating);

    // Recalculate average rating, ratingCount, and sentiment scores for the movie
    const movieRatings = this.data.ratings.filter(r => r.movieId === rating.movieId);
    const sum = movieRatings.reduce((prev, curr) => prev + curr.rating, 0);
    const avg = parseFloat((sum / movieRatings.length).toFixed(1));

    // Simple sentiment re-tally
    const positiveCount = movieRatings.filter(r => r.sentiment === "Positive").length;
    const neutralCount = movieRatings.filter(r => r.sentiment === "Neutral").length;
    const negativeCount = movieRatings.filter(r => r.sentiment === "Negative").length;
    const total = movieRatings.length;

    const movie = this.data.movies.find(m => m.id === rating.movieId);
    if (movie) {
      movie.averageRating = avg;
      movie.ratingCount = movie.ratingCount + 1;
      movie.sentiment = {
        positive: Math.round((positiveCount / total) * 100),
        neutral: Math.round((neutralCount / total) * 100),
        negative: Math.round((negativeCount / total) * 100)
      };
      // Normalize percentages to 100 in case of rounding
      const sumSenti = movie.sentiment.positive + movie.sentiment.neutral + movie.sentiment.negative;
      if (sumSenti !== 100 && sumSenti > 0) {
        movie.sentiment.positive += (100 - sumSenti);
      }
    }

    this.saveData(this.data);
    return newRating;
  }

  public addViewingRecord(history: Omit<ViewingHistory, "id" | "watchedAt">): ViewingHistory {
    const newHistory: ViewingHistory = {
      ...history,
      id: "h_" + Date.now().toString(),
      watchedAt: new Date().toISOString()
    };
    this.data.viewingHistory.push(newHistory);
    this.saveData(this.data);
    return newHistory;
  }

  public addSharedRecommendation(fromUser: string, toUser: string, movieId: string, message: string) {
    const newShare = {
      id: "s_" + Date.now().toString(),
      fromUser,
      toUser,
      movieId,
      message,
      timestamp: new Date().toISOString()
    };
    this.data.sharedRecommendations.push(newShare);
    this.saveData(this.data);
    return newShare;
  }

  public addNewMovie(movie: Movie) {
    this.data.movies.push(movie);
    this.saveData(this.data);
    return movie;
  }

  public deleteMovie(movieId: string) {
    this.data.movies = this.data.movies.filter(m => m.id !== movieId);
    this.saveData(this.data);
  }

  public deleteReview(reviewId: string) {
    this.data.ratings = this.data.ratings.filter(r => r.id !== reviewId);
    this.saveData(this.data);
  }

  public deleteUser(userId: string) {
    this.data.users = this.data.users.filter(u => u.id !== userId);
    this.saveData(this.data);
  }

  public resetToDefault() {
    this.data = {
      movies: SEED_MOVIES,
      ratings: SEED_RATINGS,
      viewingHistory: SEED_WATCHING_HISTORY,
      watchlists: {
        "u123": ["4", "10"],
        "u456": ["1", "8"],
        "u789": ["11"]
      },
      users: DEFAULT_USERS,
      sharedRecommendations: [
        { id: "s1", fromUser: "john_doe", toUser: "sarah_k", movieId: "1", message: "Hey, you simply MUST watch Interstellar. The scientific detail is incredible!", timestamp: "2026-05-25T11:00:00Z" }
      ]
    };
    this.saveData(this.data);
    return this.data;
  }
}

export const dbInstance = new DBStore();
