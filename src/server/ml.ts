import { Movie, Rating, ViewingHistory, User, UserCluster, RecommendationExplanation } from "../types.ts";
import { dbInstance } from "./db.ts";

/**
 * 1. COLLABORATIVE FILTERING SVD (Singular Value Decomposition) CLASS
 * Recreates standard Surprise / Scikit-Learn Matrix Factorization SGD in Node.js
 */
export class SVDRecommender {
  private k: number = 4; // number of latent factors
  private steps: number = 50; // training epochs
  private alpha: number = 0.005; // learning rate
  private beta: number = 0.02; // regularization strength

  private mu: number = 3.5; // global mean
  private bUser: { [userId: string]: number } = {}; // user biases map
  private bItem: { [itemId: string]: number } = {}; // item biases map
  private pUser: { [userId: string]: number[] } = {}; // user latent factors P
  private qItem: { [itemId: string]: number[] } = {}; // item latent factors Q

  constructor() {}

  /**
   * Trains user and item embeddings on rating records via Stochastic Gradient Descent (SGD)
   */
  public train(ratings: Rating[], users: User[], movies: Movie[]) {
    // Collect unique ids
    const userIds = users.map(u => u.id);
    const itemIds = movies.map(m => m.id);

    // Calculate global mean
    const validRatings = ratings.filter(r => r.rating >= 1 && r.rating <= 5);
    if (validRatings.length > 0) {
      this.mu = validRatings.reduce((sum, r) => sum + r.rating, 0) / validRatings.length;
    } else {
      this.mu = 3.5;
    }

    // Initialize biases and factors
    userIds.forEach(uId => {
      this.bUser[uId] = 0;
      this.pUser[uId] = Array.from({ length: this.k }, () => Math.random() * 0.1);
    });

    itemIds.forEach(iId => {
      this.bItem[iId] = 0;
      this.qItem[iId] = Array.from({ length: this.k }, () => Math.random() * 0.1);
    });

    // Run SGD
    for (let epoch = 0; epoch < this.steps; epoch++) {
      for (const r of validRatings) {
        const u = r.userId;
        const i = r.movieId;

        // Ensure indices are initialized
        if (this.bUser[u] === undefined) this.bUser[u] = 0;
        if (this.bItem[i] === undefined) this.bItem[i] = 0;
        if (!this.pUser[u]) this.pUser[u] = Array.from({ length: this.k }, () => Math.random() * 0.1);
        if (!this.qItem[i]) this.qItem[i] = Array.from({ length: this.k }, () => Math.random() * 0.1);

        const prediction = this.predict(u, i);
        const err = r.rating - prediction;

        // Update biases
        this.bUser[u] += this.alpha * (err - this.beta * this.bUser[u]);
        this.bItem[i] += this.alpha * (err - this.beta * this.bItem[i]);

        // Update latent factors P and Q
        const pFactors = this.pUser[u];
        const qFactors = this.qItem[i];
        for (let f = 0; f < this.k; f++) {
          const pVal = pFactors[f];
          const qVal = qFactors[f];
          pFactors[f] += this.alpha * (err * qVal - this.beta * pVal);
          qFactors[f] += this.alpha * (err * pVal - this.beta * qVal);
        }
      }
    }
  }

  /**
   * Predicts a rating for user u on item i
   */
  public predict(userId: string, itemId: string): number {
    const bu = this.bUser[userId] ?? 0;
    const bi = this.bItem[itemId] ?? 0;
    const pu = this.pUser[userId] ?? Array.from({ length: this.k }, () => 0.05);
    const qi = this.qItem[itemId] ?? Array.from({ length: this.k }, () => 0.05);

    let dot = 0;
    for (let f = 0; f < this.k; f++) {
      dot += pu[f] * qi[f];
    }

    let est = this.mu + bu + bi + dot;
    // Bound prediction between 1.0 and 5.0
    if (est < 1.0) est = 1.0;
    if (est > 5.0) est = 5.0;
    return est;
  }
}

/**
 * 2. CONTENT-BASED RECOMMENDER / CO-SINE SIMILARITY
 * Extracts features (tags, genres, keywords, director, cast) to make similarities
 */
export class ContentRecommender {
  constructor() {}

  /**
   * Computes the TF-IDF / keyword intersection cosine similarity between two movies
   */
  public computeSimilarity(movieA: Movie, movieB: Movie): number {
    if (movieA.id === movieB.id) return 1.0;

    // Build feature lists (tokenize terms)
    const termsA = this.getFeatureTokens(movieA);
    const termsB = this.getFeatureTokens(movieB);

    // Create standard vector space model
    const allTerms = Array.from(new Set([...termsA, ...termsB]));
    
    const vecA = allTerms.map(t => (termsA.includes(t) ? 1 : 0));
    const vecB = allTerms.map(t => (termsB.includes(t) ? 1 : 0));

    // Calculate dot product
    let dotProduct = 0;
    let normASum = 0;
    let normBSum = 0;

    for (let i = 0; i < allTerms.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normASum += vecA[i] * vecA[i];
      normBSum += vecB[i] * vecB[i];
    }

    const normA = Math.sqrt(normASum);
    const normB = Math.sqrt(normBSum);

    if (normA === 0 || normB === 0) return 0;
    return dotProduct / (normA * normB);
  }

  private getFeatureTokens(movie: Movie): string[] {
    const tokens: string[] = [];
    // Add genres (heavily weighted by duplicate insertions)
    movie.genres.forEach(g => tokens.push(`genre:${g.toLowerCase()}`, `genre:${g.toLowerCase()}`));
    // Add keywords
    movie.keywords.forEach(k => tokens.push(`kw:${k.toLowerCase()}`));
    // Add director
    tokens.push(`dir:${movie.director.toLowerCase()}`, `dir:${movie.director.toLowerCase()}`);
    // Add main cast members
    movie.cast.slice(0, 3).forEach(actor => tokens.push(`cast:${actor.toLowerCase()}`));
    // Add language as token
    tokens.push(`lang:${movie.language.toLowerCase()}`);
    return tokens;
  }

  /**
   * Returns a sorted list of similar movies for a target movie
   */
  public getSimilarMovies(targetMovie: Movie, allMovies: Movie[], limit: number = 5): { movie: Movie; score: number }[] {
    const results = allMovies
      .filter(m => m.id !== targetMovie.id)
      .map(m => ({
        movie: m,
        score: this.computeSimilarity(targetMovie, m)
      }))
      .sort((a, b) => b.score - a.score);

    return results.slice(0, limit);
  }
}

/**
 * 3. K-MEANS USER CLUSTERING
 * Clusters users by analyzing their view/rating history ratios across primary genres
 */
export class UserClusteringEngine {
  private numClusters: number = 3;
  private maxIterations: number = 10;
  private genres = ["Sci-Fi", "Drama", "Adventure", "Animation", "Fantasy", "Family", "Thriller", "Comedy", "Action", "Romance", "Horror"];

  constructor() {}

  /**
   * Groups users into logical demographic cohorts
   */
  public clusterUsers(users: User[], ratings: Rating[], history: ViewingHistory[], movies: Movie[]): UserCluster[] {
    if (users.length === 0) return [];

    // Create feature profiles for each user
    const profiles: { [userId: string]: number[] } = {};

    users.forEach(user => {
      // Create rating genre counts
      const userRatings = ratings.filter(r => r.userId === user.id);
      const userViews = history.filter(h => h.userId === user.id);

      const genreScores = Array(this.genres.length).fill(0);

      userRatings.forEach(r => {
        const movie = movies.find(m => m.id === r.movieId);
        if (movie) {
          movie.genres.forEach(g => {
            const index = this.genres.indexOf(g);
            if (index !== -1) {
              genreScores[index] += r.rating; // heavy weight to highly rated genres
            }
          });
        }
      });

      userViews.forEach(v => {
        const movie = movies.find(m => m.id === v.movieId);
        if (movie) {
          movie.genres.forEach(g => {
            const index = this.genres.indexOf(g);
            if (index !== -1) {
              genreScores[index] += 1; // minor padding for views
            }
          });
        }
      });

      // Normalize profile vector to summon frequencies
      const sum = genreScores.reduce((p, c) => p + c, 0);
      profiles[user.id] = sum > 0 ? genreScores.map(val => val / sum) : Array(this.genres.length).fill(0);
    });

    // Run custom K-Means initialized from static points for determinism
    const centroids: number[][] = [
      // Cluster 0: Heavy Sci-Fi & Action
      Array(this.genres.length).fill(0).map((_, i) => (this.genres[i] === "Sci-Fi" || this.genres[i] === "Action" ? 0.6 : 0.05)),
      // Cluster 1: Heavy Drama & Art (Drama, Biography, Romance)
      Array(this.genres.length).fill(0).map((_, i) => (this.genres[i] === "Drama" || this.genres[i] === "Romance" ? 0.6 : 0.05)),
      // Cluster 2: Heavy Family & Animation
      Array(this.genres.length).fill(0).map((_, i) => (this.genres[i] === "Animation" || this.genres[i] === "Fantasy" ? 0.6 : 0.05))
    ];

    // Iterative clustering
    let assignments: { [userId: string]: number } = {};

    for (let iter = 0; iter < this.maxIterations; iter++) {
      assignments = {};
      users.forEach(u => {
        const prof = profiles[u.id];
        let minDist = Infinity;
        let bestClust = 0;

        for (let c = 0; c < this.numClusters; c++) {
          const cCentroid = centroids[c];
          // Cosine / Euclidean distance calculation
          let distSq = 0;
          for (let d = 0; d < this.genres.length; d++) {
            const diff = prof[d] - cCentroid[d];
            distSq += diff * diff;
          }
          if (distSq < minDist) {
            minDist = distSq;
            bestClust = c;
          }
        }
        assignments[u.id] = bestClust;
      });

      // Recalculate centroids
      for (let c = 0; c < this.numClusters; c++) {
        const clusterUsers = users.filter(u => assignments[u.id] === c);
        if (clusterUsers.length > 0) {
          const avgVector = Array(this.genres.length).fill(0);
          clusterUsers.forEach(u => {
            const p = profiles[u.id];
            for (let d = 0; d < this.genres.length; d++) avgVector[d] += p[d];
          });
          centroids[c] = avgVector.map(val => val / clusterUsers.length);
        }
      }
    }

    // Translate user clusters for high visual presentation using PCA-like coefficients
    return users.map(user => {
      const cId = assignments[user.id] ?? 0;
      const prof = profiles[user.id];

      // Formulate 2D projection
      // x projects sci-fi/action vs animation index ratios
      const x = parseFloat(((prof[0] * 1.5 + prof[8] * 1.0) - (prof[3] * 1.5 + prof[2] * 0.8)).toFixed(3));
      // y projects emotional drama vs horror/bizarre index ratios
      const y = parseFloat(((prof[1] * 1.5 + prof[9] * 1.0) - (prof[10] * 1.5 + prof[6] * 0.5)).toFixed(3));

      // Fetch dominant genre
      let maxIdx = 0;
      let maxVal = -1;
      prof.forEach((v, idx) => {
        if (v > maxVal) {
          maxVal = v;
          maxIdx = idx;
        }
      });
      const dominant = maxVal > 0 ? this.genres[maxIdx] : "None";

      return {
        userId: user.id,
        clusterId: cId,
        coordinates: [x, y],
        dominantGenre: dominant
      };
    });
  }
}

/**
 * 4. HYBRID RECOMMENDATION BALANCER
 * Dynamically binds SVD Rating Predictions + Content Cosine + Universal Popularity
 * yielding explainable factors & weights!
 */
export class HybridRecommendationEngine {
  private listCF = new SVDRecommender();
  private listContent = new ContentRecommender();

  constructor() {}

  /**
   * Builds the comprehensive hybrid pipeline and outputs Explainable AI Confidence Scores
   */
  public generateHybridRecommendations(
    userId: string,
    allMovies: Movie[],
    ratings: Rating[],
    users: User[],
    history: ViewingHistory[],
    limit: number = 8
  ): { movie: Movie; explanation: RecommendationExplanation }[] {
    // 1. Train Collaborative Filtering Matrix
    this.listCF.train(ratings, users, allMovies);

    // Get current user profile preferences
    const currentUser = users.find(u => u.id === userId);
    const userHistory = history.filter(h => h.userId === userId);
    const watchedMovieIds = userHistory.map(h => h.movieId);

    // Calculate dynamic weights based on user rating count
    const userRatingCount = ratings.filter(r => r.userId === userId).length;
    let cfWeight = 0.5;
    let contentWeight = 0.4;
    let popWeight = 0.1;

    if (userRatingCount === 0) {
      // Cold start: rely purely on content and popularity
      cfWeight = 0.05;
      contentWeight = 0.65;
      popWeight = 0.3;
    } else if (userRatingCount > 10) {
      // Heavy user: trust Collaborative SVD bias matrices more!
      cfWeight = 0.7;
      contentWeight = 0.2;
      popWeight = 0.1;
    }

    // Precalculate content similarity centroids for user's watched list
    const averageSimMap: { [movieId: string]: number } = {};
    const favGenres = currentUser?.preferences.favoriteGenres || [];

    // Score all movies
    const scores = allMovies.map(movie => {
      // A. Collaborative Filtering SVD score (normalized to 0-1)
      const estRating = this.listCF.predict(userId, movie.id);
      const cfScoreNormalized = (estRating - 1) / 4; // Map 1-5 to 0-1

      // B. Content-Based Score (Cosine similarity against previously watched)
      let contentScoreSum = 0;
      if (watchedMovieIds.length > 0) {
        watchedMovieIds.forEach(wId => {
          const wMovie = allMovies.find(m => m.id === wId);
          if (wMovie) {
            contentScoreSum += this.listContent.computeSimilarity(wMovie, movie);
          }
        });
        averageSimMap[movie.id] = contentScoreSum / watchedMovieIds.length;
      } else {
        // Fallback to genre overlap
        let overlap = 0;
        movie.genres.forEach(g => {
          if (favGenres.includes(g)) overlap++;
        });
        averageSimMap[movie.id] = favGenres.length > 0 ? overlap / favGenres.length : 0.2;
      }
      const ctScore = averageSimMap[movie.id];

      // C. Popularity Score (Normalized relative standing)
      const maxPopularity = Math.max(...allMovies.map(m => m.popularityScore), 100);
      const popScoreNormalized = movie.popularityScore / maxPopularity;

      // Weighted sum aggregation
      const finalScore = (cfScoreNormalized * cfWeight) + (ctScore * contentWeight) + (popScoreNormalized * popWeight);
      const confidence = Math.round(finalScore * 100);

      // Create rich explanation reasons based on feature importance weights
      let reason = "";
      const factors: { name: string; weight: number }[] = [
        { name: "Collaborative Taste Profiling", weight: Math.round(cfWeight * 100) },
        { name: "Content Meta-Tag Match", weight: Math.round(contentWeight * 100) },
        { name: "Universal Streaming Popularity", weight: Math.round(popWeight * 100) }
      ];

      if (watchedMovieIds.length > 0 && ctScore > 0.4) {
        const matchingWatched = allMovies.find(m => watchedMovieIds.includes(m.id) && this.listContent.computeSimilarity(m, movie) > 0.4);
        const matchingGenre = movie.genres.find(g => favGenres.includes(g));

        if (matchingWatched) {
          reason = `Recommended because your taste profile aligns with users who enjoyed "${matchingWatched.title}".`;
        } else if (matchingGenre) {
          reason = `Recommended because you enjoy ${matchingGenre} cinema and premium thematic screenplays.`;
        } else {
          reason = `Top pick reflecting movie similarities and streaming trends tailored for you.`;
        }
      } else {
        const matchesPrefGenre = movie.genres.some(g => favGenres.includes(g));
        if (matchesPrefGenre) {
          reason = `Highly recommended because it sits directly inside your stated genre preference of ${favGenres.join(", ")}.`;
        } else {
          reason = `Intelligent CineMatch Recommendation based on breakout audience response metrics.`;
        }
      }

      return {
        movie,
        explanation: {
          movieId: movie.id,
          confidenceScore: confidence,
          reason,
          factors
        }
      };
    });

    // Exclude currently watched/rated items if possible, then sort
    // Let's filter out watched or rated? Usually it's nice to allow "similar to watched" but filter "Recommended for you"
    const finalRecs = scores
      .sort((a, b) => b.explanation.confidenceScore - a.explanation.confidenceScore)
      .slice(0, limit);

    return finalRecs;
  }
}

/**
 * 5. SENTIMENT VALENCE ANALYZER
 * Analyzes natural language reviews for immediate Positive, Neutral, Negative standing
 */
export function analyzeReviewSentiment(text: string): "Positive" | "Neutral" | "Negative" {
  const norm = text.toLowerCase();

  const posWords = [
    "masterpiece", "spectacular", "amazing", "stellar", "brilliant", "breathtaking",
    "stunning", "phenomenal", "excellent", "incredible", "loved", "perfect", "fun",
    "unique", "haunting", "intense", "great", "best", "good", "love", "must watch", "fantastic"
  ];
  const negWords = [
    "boring", "worst", "brutal", "slow", "terrible", "awful", "waste", "bad",
    "disappointed", "prolonged", "overbearing", "weird", "uninteresting", "poor", "hate"
  ];

  let pScore = 0;
  let nScore = 0;

  posWords.forEach(w => {
    const regex = new RegExp(`\\b${w}\\b`, "g");
    const matches = norm.match(regex);
    if (matches) pScore += matches.length;
  });

  negWords.forEach(w => {
    const regex = new RegExp(`\\b${w}\\b`, "g");
    const matches = norm.match(regex);
    if (matches) nScore += matches.length;
  });

  if (pScore > nScore) return "Positive";
  if (nScore > pScore) return "Negative";
  return "Neutral";
}

/**
 * 6. MOVIE SUCCESS REGRESSION PREDICTOR
 * Simulates XGBoost or linear forest regression algorithms
 */
export function predictMovieSuccess(
  genre: string,
  castPower: number, // 1-100 rating
  directorReputation: number, // 1-100 rating
  budgetMill: number,
  platformSentimentRatio: number // decimal 0.0 - 1.0 (positive review ratio)
): { score: number; boxOfficeEst: number; boxOfficeProb: string } {
  // Simulates standard box office predictions based on coefficients
  // Genre constant adjustments: Sci-Fi and Action have huge ticket scales, Drama has smaller but steady, etc.
  let scaleFactor = 1.0;
  if (genre === "Sci-Fi" || genre === "Action") {
    scaleFactor = 1.5;
  } else if (genre === "Animation" || genre === "Adventure") {
    scaleFactor = 1.3;
  } else if (genre === "Drama") {
    scaleFactor = 0.85;
  } else if (genre === "Horror") {
    scaleFactor = 1.1; // extreme profits vs low budgets
  }

  // Linear / Non-linear combination of regressions
  const expectedQuality = (castPower * 0.3) + (directorReputation * 0.4) + (platformSentimentRatio * 100 * 0.3);
  const popularityBias = expectedQuality * scaleFactor;

  // Box office potential calculation model
  const boxEst = budgetMill * (popularityBias / 70) * (2.1 + (platformSentimentRatio - 0.5) * 2);
  const roundedBox = parseFloat(boxEst.toFixed(1));

  let probabilityDecision = "High Return (Breakout potential)";
  const ratio = roundedBox / (budgetMill || 1);
  if (ratio > 3.0) probabilityDecision = "Blockbuster Hit (Extremely Robust Return)";
  else if (ratio > 1.5) probabilityDecision = "Profitable (Strong theatrical & streaming)";
  else if (ratio > 0.9) probabilityDecision = "Break Even (Solid digital returns)";
  else probabilityDecision = "High Loss / Flop (Under-performed production multipliers)";

  return {
    score: Math.min(Math.round(popularityBias), 100),
    boxOfficeEst: roundedBox,
    boxOfficeProb: probabilityDecision
  };
}
