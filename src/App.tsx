import React, { useState, useEffect } from "react";
import {
  Film,
  TrendingUp,
  Search,
  Lock,
  Plus,
  Play,
  Bookmark,
  Share2,
  Trash2,
  RefreshCw,
  Cpu,
  Tv,
  ExternalLink,
  ChevronRight,
  Info,
  Clock,
  Sparkles,
  User,
  Heart,
  Network,
  X,
  MessageCircle,
  HelpCircle,
  Star
} from "lucide-react";

import MovieCard from "./components/MovieCard.tsx";
import RatingStars from "./components/RatingStars.tsx";
import RecommendationGauge from "./components/RecommendationGauge.tsx";
import SuccessPredictor from "./components/SuccessPredictor.tsx";
import KnowledgeGraph from "./components/KnowledgeGraph.tsx";
import TrendDashboard from "./components/TrendDashboard.tsx";
import AiAssistant from "./components/AiAssistant.tsx";
import SocialHub from "./components/SocialHub.tsx";
import TrailerBackground from "./components/TrailerBackground.tsx";
import { Movie, Rating, RecommendationExplanation } from "./types.ts";
import { MOVIE_SETS_NAMES, getMovieSetsMap } from "./server/seed_data.ts";

export default function App() {
  // Navigation Tabs: home, analytics, success, relations, assistant, social, admin
  const [activeTab, setActiveTab] = useState<"home" | "analytics" | "success" | "relations" | "assistant" | "social" | "admin">("home");

  // Authentication State (Simulates instant profiles toggles)
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [usersList, setUsersList] = useState<any[]>([]);

  // Database Core Lists
  const [moviesList, setMoviesList] = useState<Movie[]>([]);
  const [ratingsList, setRatingsList] = useState<Rating[]>([]);
  const [watchlist, setWatchlist] = useState<string[]>([]);
  const [userAnalytics, setUserAnalytics] = useState<any>(null);

  // Hybrid recommendation models
  const [hybridRecs, setHybridRecs] = useState<{ movie: Movie; explanation: RecommendationExplanation }[]>([]);

  // Search and Filtration states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGenreFilter, setSelectedGenreFilter] = useState("All");

  const [selectedMovieSetName, setSelectedMovieSetName] = useState("Sci-Fi Odyssey");

  const SET_TAGLINES: Record<string, string> = {
    "Sci-Fi Odyssey": "Deep space voyages, cosmic wormholes, and exploration beyond the reach of human knowledge.",
    "Nolan Cinematic Universe": "Masterpieces in chronological distortion, absolute sacrifice, and architectural illusion.",
    "Cyberpunk & Tech Sagas": "Neon streets, sophisticated machine algorithms, and synthetic replicant futures.",
    "Mind-bending Thrillers": "Fractured mirrors, psychological labyrinths, and twisted perspectives of sanity.",
    "Ghibli & Hand-Drawn Magic": "Whimsical forest spirits, castle wizards, and beautiful hand-drawn watercolor magic.",
    "Classic Crime Chronicles": "The dark, gold-paved empires of street wiseguys, labor unions, and absolute betrayals.",
    "Adrenaline & Action Heroes": "High-octane car chases, bulletproof suits, and legendary blades in close combat.",
    "Eerie Horror & Cults": "Sunlit folktales, ancestral hexes, and dark pagan occurrences in isolated margins.",
    "Heartfelt Romances": "Tearful sunrises, star-crossed timelines, and memories chosen to be forgotten.",
    "Modern Biographical Masterpieces": "The tragic genius of physicists, mathematicians, and programmers who changed the globe.",
    "Rhythmic Musicals": "Tapping shoes, heavy drum beats, and pop stardom rise with acoustic golden chords.",
    "High-Stakes Sports Dramas": "Underdog stat solvers, Formula One asphalt rivalries, and the boxing rounds of legends.",
    "Epic Fantasy Legends": "Medieval sorcerers, Mount Doom dragons, and ancient stone mazes of our dreaming.",
    "Enigmatic Detective Whodunits": "Locked-cabin train murders, private Greek islands, and the donut holes of intuition.",
    "Dark Contemporary Satire": "Class divisions, planet-killer comets, and high-concept menus of modern vanity.",
    "Sun-drenched Summer Ventures": "Scenic road trips, secret maps to Thai beaches, and yellow Volkswagen van ventures.",
    "Family & Kids Adventures": "Toys coming alive, Mexican Underworld melodies, and puberty's control panel dashboards.",
    "Dazzling Space Explorations": "Zero-G spacewalk emergencies, lunar lander trials, and potato fields on Mars.",
    "Retro 80s Neon Classics": "Synthesizer-heavy pop getaway drives, retro computer grids, and camcorder feeds.",
    "Underdog Triumphs": "Shank prison escapes, boxes of Alabama chocolates, and the art of rising above any obstacle."
  };

  // Selected Detail Modal Movie
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [ratingInput, setRatingInput] = useState(5);
  const [reviewInput, setReviewInput] = useState("");
  const [similarityLimit, setSimilarityLimit] = useState(4); // TF-IDF Content similarity slider
  const [similarMovies, setSimilarMovies] = useState<{ movie: Movie; score: number }[]>([]);

  // Admin Custom Movie Form States
  const [newTitle, setNewTitle] = useState("");
  const [newDirector, setNewDirector] = useState("");
  const [newGenres, setNewGenres] = useState("Sci-Fi");
  const [newCast, setNewCast] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const allGenresList = [
    "All", "Sci-Fi", "Drama", "Action", "Adventure", "Animation", "Comedy", "Thriller", "Biography", "Horror", "Romance", "Musical"
  ];

  // Load Seed Database from full-stack Express Server
  const fetchBaseData = async () => {
    try {
      const moviesResp = await fetch("/api/movies");
      const movies = await moviesResp.json();
      setMoviesList(movies);

      const ratingsResp = await fetch("/api/ratings");
      const ratings = await ratingsResp.json();
      setRatingsList(ratings);

      // We login as John Doe by default for presentation
      const loginResp = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: "john_doe" })
      });
      const loginData = await loginResp.json();
      setCurrentUser(loginData.user);

      // Fetch watchlists
      const watchResp = await fetch(`/api/watchlist/${loginData.user.id}`);
      const watchList = await watchResp.json();
      setWatchlist(watchList);

      // Mock users pool to let recruiters switch profiles
      setUsersList([
        { id: "u123", username: "john_doe", email: "john@cinematch.ai", role: "user", label: "John Doe (Sci-Fi / Action Lover)" },
        { id: "u456", username: "sarah_k", email: "sarah@cinematch.ai", role: "user", label: "Sarah K (Drama / Thriller Critic)" },
        { id: "u789", username: "anime_lover", email: "miyazaki@cinematch.ai", role: "user", label: "Anime Lover (Animation Fan)" },
        { id: "admin", username: "admin_pinal", email: "admin@cinematch.ai", role: "admin", label: "Admin (Full Catalog Access)" }
      ]);
    } catch (err) {
      console.error("Express backend communication failure: ", err);
    }
  };

  // Fetch recommendations and analytics for the current active user
  const fetchUserSpecificData = async () => {
    if (!currentUser) return;
    try {
      // 1. Fetch Hybrid Predictions (SVD + TF-IDF)
      const reqRecs = await fetch("/api/recs/hybrid", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: currentUser.id, limit: 8 })
      });
      const recsJson = await reqRecs.json();
      setHybridRecs(recsJson);

      // 2. Fetch User Streaming Analytics
      const reqAnalytics = await fetch(`/api/analytics/user/${currentUser.id}`);
      const analyticsJson = await reqAnalytics.json();
      setUserAnalytics(analyticsJson);

      // 3. Sync watchlist
      const watchResp = await fetch(`/api/watchlist/${currentUser.id}`);
      const watchList = await watchResp.json();
      setWatchlist(watchList);
    } catch (err) {
      console.error("Failed loading preferences", err);
    }
  };

  useEffect(() => {
    fetchBaseData();
  }, []);

  useEffect(() => {
    fetchUserSpecificData();
  }, [currentUser]);

  // Recurse similar movies list on TF-IDF limit sliding
  useEffect(() => {
    if (selectedMovie && moviesList.length > 0) {
      // Direct client Content similarity scoring
      const contentTokens = (movie: Movie) => [
        ...movie.genres.map(g => `g:${g.toLowerCase()}`),
        ...movie.keywords.map(k => `k:${k.toLowerCase()}`),
        `d:${movie.director.toLowerCase()}`
      ];

      const vecIntersection = (movieA: Movie, movieB: Movie) => {
        const tokensA = contentTokens(movieA);
        const tokensB = contentTokens(movieB);
        let intersection = 0;
        tokensA.forEach(t => {
          if (tokensB.includes(t)) intersection += 1;
        });
        const union = new Set([...tokensA, ...tokensB]).size;
        return union > 0 ? parseFloat((intersection / union).toFixed(2)) : 0;
      };

      const results = moviesList
        .filter(m => m.id !== selectedMovie.id)
        .map(m => ({
          movie: m,
          score: vecIntersection(selectedMovie, m)
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, similarityLimit);

      setSimilarMovies(results);
    }
  }, [selectedMovie, moviesList, similarityLimit]);

  // Switch Profiles dynamically to demo Collaborative Filtering shifts
  const handleUserSwitch = async (username: string) => {
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username })
      });
      const data = await response.json();
      setCurrentUser(data.user);
    } catch (err) {
      console.error(err);
    }
  };

  // Toggle watchlist items
  const handleWatchlistToggle = async (movieId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!currentUser) return;

    const exists = watchlist.includes(movieId);
    try {
      if (exists) {
        await fetch(`/api/watchlist/${currentUser.id}/${movieId}`, { method: "DELETE" });
        setWatchlist((prev) => prev.filter(id => id !== movieId));
      } else {
        await fetch("/api/watchlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: currentUser.id, movieId })
        });
        setWatchlist((prev) => [...prev, movieId]);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Submit dynamic review with Sentiment Analyzer
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMovie || !currentUser) return;

    try {
      const response = await fetch("/api/ratings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          movieId: selectedMovie.id,
          userId: currentUser.id,
          username: currentUser.username,
          rating: ratingInput,
          reviewText: reviewInput
        })
      });

      if (response.ok) {
        const savedReview = await response.json();

        // Append to local rating list immediately
        setRatingsList((prev) => [...prev, savedReview.rating]);
        setReviewInput("");

        // Refetch full movies metrics to sync average rating percentages
        const moviesResp = await fetch("/api/movies");
        const freshMovies = await moviesResp.json();
        setMoviesList(freshMovies);

        // Find updated movie representation to sync modal average
        const refreshedMovie = freshMovies.find((m: Movie) => m.id === selectedMovie.id);
        if (refreshedMovie) {
          setSelectedMovie(refreshedMovie);
        }

        // Re-call hybrid pipelines
        fetchUserSpecificData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Submit brand new movie layout (Admin tab)
  const handleCreateMovie = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/movies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          genres: newGenres,
          director: newDirector,
          cast: newCast,
          description: newDesc
        })
      });

      if (response.ok) {
        setNewTitle("");
        setNewDirector("");
        setNewCast("");
        setNewDesc("");
        setActiveTab("home");

        // Reload catalogs
        const moviesResp = await fetch("/api/movies");
        const movies = await moviesResp.json();
        setMoviesList(movies);
        fetchUserSpecificData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Safe delete movie
  const handleDeleteMovie = async (movieId: string) => {
    try {
      const resp = await fetch(`/api/movies/${movieId}`, { method: "DELETE" });
      if (resp.ok) {
        setMoviesList((prev) => prev.filter(m => m.id !== movieId));
        fetchUserSpecificData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Clean wipe back to default seed datasets
  const handleDbReset = async () => {
    try {
      const resp = await fetch("/api/db/reset", { method: "POST" });
      if (resp.ok) {
        fetchBaseData();
        fetchUserSpecificData();
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Autocomplete matching queries
  const getSearchedMovies = () => {
    const norm = searchQuery.toLowerCase().trim();
    if (!norm) return [];

    return moviesList.filter((m) => {
      return (
        m.title.toLowerCase().includes(norm) ||
        m.director.toLowerCase().includes(norm) ||
        m.cast.some(actor => actor.toLowerCase().includes(norm)) ||
        m.genres.some(genre => genre.toLowerCase().includes(norm)) ||
        m.keywords.some(keyword => keyword.toLowerCase().includes(norm)) ||
        m.releaseYear.toString().includes(norm) ||
        m.language.toLowerCase().includes(norm)
      );
    });
  };

  const getFilteredMovies = () => {
    if (selectedGenreFilter === "All") return moviesList;
    return moviesList.filter((m) => m.genres.includes(selectedGenreFilter));
  };

  const searched = getSearchedMovies();
  const filtered = getFilteredMovies();

  // Featured banner top movie pick
  const featuredMovie = moviesList.find(m => m.id === "1") || moviesList[0];

  // Dynamic computation of 20 movie sets with 20 movies in each
  const movieSetsMap = React.useMemo(() => {
    if (moviesList.length === 0) return {};
    return getMovieSetsMap(moviesList);
  }, [moviesList]);

  const currentSetMovies = React.useMemo(() => {
    return movieSetsMap[selectedMovieSetName] || [];
  }, [movieSetsMap, selectedMovieSetName]);

  return (
    <div className="min-h-screen bg-[#050810] text-[#F3F4F6] flex flex-col font-sans selection:bg-violet-600 selection:text-white">

      {/* Primary Top Header Area */}
      <header className="sticky top-0 z-40 bg-[#070A14]/80 backdrop-blur-md border-b border-gray-900 px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2.5 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 text-white shadow-lg shadow-violet-900/40">
            <Tv size={20} className="fill-current animate-pulse" />
          </div>
          <div>
            <h1 className="text-md sm:text-lg font-display font-bold tracking-tight bg-gradient-to-r from-white via-gray-200 to-violet-400 bg-clip-text text-transparent">
              CINE MATCH AI
            </h1>
            <p className="text-[10px] font-mono uppercase tracking-wider text-violet-400 font-semibold leading-none mt-0.5">
              Streaming Recommendation Engine
            </p>
          </div>
        </div>

        {/* Dynamic Search Box */}
        <div className="relative w-full max-w-sm">
          <Search size={15} className="absolute left-3 top-2.5 text-gray-500" />
          <input
            type="text"
            placeholder="Search movie, director, actor, genre..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#111625] border border-gray-800/80 focus:border-violet-500 rounded-lg pl-9 pr-8 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-violet-500 text-white text-ellipsis transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-2 bg-transparent border-0 hover:text-white text-gray-500 focus:outline-none"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Profile Switcher Hub */}
        <div className="flex items-center gap-2">
          {currentUser && (
            <div className="text-right hidden sm:block">
              <span className="text-[9px] font-mono text-gray-500 uppercase">Interactive Persona</span>
              <p className="text-xs font-semibold text-gray-100 font-mono">@{currentUser.username}</p>
            </div>
          )}
          <select
            value={currentUser?.username || ""}
            onChange={(e) => handleUserSwitch(e.target.value)}
            className="bg-[#111625] border border-gray-800 rounded-lg py-1.5 px-3 text-xs text-violet-300 font-mono focus:outline-none font-medium hover:border-violet-500/50 cursor-pointer"
          >
            {usersList.map((u) => (
              <option key={u.id} value={u.username} className="bg-[#050810] text-[#F3F4F6]">
                {u.label}
              </option>
            ))}
          </select>
        </div>
      </header>

      {/* Main Structural Body View (Static Lateral Sidebar Navigation) */}
      <div className="flex-1 flex flex-col md:flex-row">

        {/* Sidebar Container */}
        <aside className="w-full md:w-64 bg-[#080B14] border-r border-[#111625] p-5 flex flex-col justify-between gap-6 flex-shrink-0">
          <div className="space-y-6">
            <div>
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-3">
                CineMatch Modules
              </span>
              <nav className="space-y-1">
                <button
                  onClick={() => { setActiveTab("home"); setSearchQuery(""); }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 border bg-transparent ${activeTab === "home" ? "text-white bg-violet-950/40 border-violet-800/40" : "text-gray-400 border-transparent hover:text-white"}`}
                >
                  <Film size={15} />
                  <span>Home Dashboard</span>
                </button>

                <button
                  onClick={() => setActiveTab("analytics")}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 border bg-transparent ${activeTab === "analytics" ? "text-white bg-violet-950/40 border-violet-800/40" : "text-gray-400 border-transparent hover:text-white"}`}
                >
                  <TrendingUp size={15} />
                  <span>Trending Analytics</span>
                </button>

                <button
                  onClick={() => setActiveTab("relations")}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 border bg-transparent ${activeTab === "relations" ? "text-white bg-violet-950/40 border-violet-800/40" : "text-gray-400 border-transparent hover:text-white"}`}
                >
                  <Network size={15} />
                  <span>Movie Knowledge Graph</span>
                </button>

                <button
                  onClick={() => setActiveTab("assistant")}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 border bg-transparent ${activeTab === "assistant" ? "text-white bg-violet-950/40 border-violet-800/40" : "text-gray-400 border-transparent hover:text-white"}`}
                >
                  <Sparkles size={15} />
                  <span>AI Movie Companion</span>
                </button>

                <button
                  onClick={() => setActiveTab("success")}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 border bg-transparent ${activeTab === "success" ? "text-white bg-violet-950/40 border-violet-800/40" : "text-gray-400 border-transparent hover:text-white"}`}
                >
                  <Cpu size={15} />
                  <span>AI Success Predictor</span>
                </button>

                <button
                  onClick={() => setActiveTab("social")}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 border bg-transparent ${activeTab === "social" ? "text-white bg-violet-950/40 border-violet-800/40" : "text-gray-400 border-transparent hover:text-white"}`}
                >
                  <Share2 size={15} />
                  <span>Social Rec Hub</span>
                </button>

                {currentUser?.role === "admin" && (
                  <button
                    onClick={() => setActiveTab("admin")}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-all duration-200 border bg-transparent ${activeTab === "admin" ? "text-white bg-violet-950/40 border-violet-800/40" : "text-gray-400 border-transparent hover:text-white"}`}
                  >
                    <Lock size={15} className="text-amber-400" />
                    <span>Admin Catalog</span>
                  </button>
                )}
              </nav>
            </div>

            {/* Quick Stats sidebar overlay */}
            {userAnalytics && (
              <div className="p-4 bg-[#111625]/80 border border-gray-900 rounded-xl space-y-2.5 hidden md:block">
                <span className="text-[9px] font-mono uppercase tracking-wider text-gray-500">Entertainment Profile</span>
                <div className="flex justify-between items-center text-[11px] font-mono">
                  <span className="text-gray-400 flex items-center gap-1"><Clock size={12} /> Watch Time</span>
                  <span className="text-white font-bold">{userAnalytics.totalWatchTime} mins</span>
                </div>
                {userAnalytics.favoriteGenres && userAnalytics.favoriteGenres.length > 0 && (
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider">Top Taste</span>
                    <span className="block text-xs font-semibold text-violet-400 mt-1">
                      {userAnalytics.favoriteGenres[0].name} ({userAnalytics.favoriteGenres[0].value} pts)
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Designer / Developer Enthusiastic Credit Card */}
          <div className="pt-4 border-t border-gray-900/80 space-y-3">
            <span className="text-[9px] font-mono uppercase tracking-widest text-[#FBBC05] font-bold block">
              Creator Profile
            </span>
            <div className="relative bg-[#0c101a]/90 border border-violet-950/60 rounded-xl p-3.5 overflow-hidden transition-all duration-300 hover:border-violet-500/30 group">
              {/* Subtle background gradient glow */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-violet-600/10 rounded-full blur-xl group-hover:bg-violet-600/20 transition-all duration-500" />
              
              <div className="flex items-center gap-2.5 mb-2 relative z-10">
                <div className="p-1.5 rounded-lg bg-violet-950 text-violet-400 group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                  <User size={13} className="fill-current" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-white font-sans tracking-tight">Jyoti Kumar</h4>
                  <p className="text-[10px] font-mono text-gray-500">Platform Architect</p>
                </div>
              </div>

              <p className="text-[11px] text-gray-400 leading-relaxed italic mb-2 relative z-10">
                "Engineered with intense passion to deliver high-performance collaborative filter predictions!"
              </p>

              <div className="space-y-1.5 pt-2 border-t border-gray-900/60 relative z-10">
                <a 
                  href="mailto:jknewcar25@gmail.com" 
                  className="flex items-center gap-1.5 text-[10.5px] font-mono text-gray-400 hover:text-violet-400 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  jknewcar25@gmail.com
                </a>
                <div className="flex items-center gap-1 text-[9px] font-mono text-gray-500">
                  <span>Crafted with</span>
                  <Heart size={10} className="text-rose-500 fill-current animate-bounce" />
                  <span>& absolute dedication</span>
                </div>
              </div>
            </div>
          </div>

          {/* Database Control Wipes */}
          <div className="border-t border-gray-900 pt-3 mt-auto">
            <button
              onClick={handleDbReset}
              className="w-full text-left text-[10px] font-mono font-bold tracking-wider text-gray-500 hover:text-rose-400 transition-colors uppercase flex items-center gap-2"
              title="Reset full state to base seeded values"
            >
              <RefreshCw size={11} className="animate-spin-slow" />
              Reset State Database
            </button>
          </div>
        </aside>

        {/* Central Content Panel Canvas */}
        <main className="flex-1 bg-[#060913] p-6 lg:p-8 overflow-y-auto space-y-8">

          {/* Autocomplete Search Results Landing view */}
          {searchQuery ? (
            <div className="space-y-5">
              <div className="flex justify-between items-center border-b border-gray-900 pb-3">
                <div>
                  <span className="text-[10px] font-mono text-violet-400 uppercase">Database Queries Output</span>
                  <h2 className="text-xl font-display font-bold text-white tracking-tight">
                    Search Results for "{searchQuery}"
                  </h2>
                </div>
                <button
                  onClick={() => setSearchQuery("")}
                  className="bg-transparent border-0 text-xs font-mono text-gray-400 hover:text-white focus:outline-none"
                >
                  Clear search
                </button>
              </div>

              {searched.length === 0 ? (
                <div className="text-center py-20 text-gray-500 font-mono text-xs">
                  No movies found matching key tokens in titles, actors, directors, or tags.
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {searched.map((m) => (
                    <MovieCard
                      key={m.id}
                      movie={m}
                      onSelect={(movie) => setSelectedMovie(movie)}
                      inWatchlist={watchlist.includes(m.id)}
                      onWatchlistToggle={handleWatchlistToggle}
                    />
                  ))}
                </div>
              )}
            </div>
          ) : (
            // Tabs router switcher
            <>
              {activeTab === "home" && (
                <div className="space-y-10">

                  {/* 1. Large IMAX Hero Spotlight Banner */}
                  {featuredMovie && (
                    <div className="relative rounded-2xl overflow-hidden border border-gray-900 bg-black min-h-[380px] flex items-end">
                      {/* Gradient Backdrop Mask */}
                      <div className="absolute inset-0 z-0">
                        <img
                          src={featuredMovie.backdrop}
                          alt={featuredMovie.title}
                          className="w-full h-full object-cover opacity-35"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#060913] via-[#060913]/30 to-transparent" />
                      </div>

                      {/* Spotlight description info */}
                      <div className="relative z-10 p-6 lg:p-10 space-y-4 max-w-3xl">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase bg-violet-600 tracking-wider text-white">
                            Hero Spotlight
                          </span>
                          <span className="text-[11px] font-mono text-[#FBBC05] font-semibold flex items-center gap-1">
                            ★ {featuredMovie.averageRating}
                          </span>
                        </div>

                        <h2 className="text-3xl lg:text-4xl font-display font-black text-white tracking-tight leading-none">
                          {featuredMovie.title}
                        </h2>

                        <p className="text-xs text-gray-300 leading-relaxed font-sans line-clamp-3">
                          {featuredMovie.description}
                        </p>

                        <div className="flex flex-wrap gap-4 pt-2">
                          <button
                            onClick={() => setSelectedMovie(featuredMovie)}
                            className="bg-violet-600 hover:bg-violet-500 text-white font-semibold flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs shadow-lg shadow-violet-900/30 transition duration-300"
                          >
                            <Play size={14} className="fill-current" />
                            Stream Trailer Details
                          </button>

                          <button
                            onClick={(e) => handleWatchlistToggle(featuredMovie.id, e)}
                            className="bg-transparent border border-gray-700 hover:border-violet-500 text-gray-300 hover:text-white px-5 py-2.5 rounded-lg text-xs font-semibold transition duration-300 flex items-center gap-1.5"
                          >
                            <Bookmark size={14} />
                            {watchlist.includes(featuredMovie.id) ? "In My Watchlist" : "Add to Watchlist"}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 2. CineMatch Hybrid Predictions (SVD Matrix + Content similarity matching) */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-900 pb-3">
                      <div>
                        <span className="text-[9px] font-mono text-violet-400 uppercase tracking-widest font-bold">
                          Personalized Intelligence
                        </span>
                        <h3 className="text-lg font-sans font-bold text-white tracking-tight">
                          CineMatch Hybrid Picks For You (Custom SVD + TF-IDF)
                        </h3>
                      </div>
                      <div className="text-[10px] font-mono text-gray-500 uppercase">
                        Taste coefficients customized for: @{currentUser?.username || "Guest"}
                      </div>
                    </div>

                    {hybridRecs.length === 0 ? (
                      <div className="text-center py-8 font-mono text-xs text-gray-500">
                        CineMatch neural predictions loading... Ensure Express is fully connected.
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {hybridRecs.map(({ movie, explanation }) => (
                          <div key={movie.id} className="relative space-y-2">
                            <MovieCard
                              movie={movie}
                              onSelect={(m) => setSelectedMovie(m)}
                              inWatchlist={watchlist.includes(movie.id)}
                              onWatchlistToggle={handleWatchlistToggle}
                            />
                            {/* Display hybrid confidence match percent tag */}
                            <div className="bg-[#111625] border border-gray-900/80 p-2 rounded-lg flex items-center justify-between text-[10px] font-mono">
                              <span className="text-gray-400">Match score:</span>
                              <span className="text-emerald-400 font-bold tracking-tight">{explanation.confidenceScore}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* CineMatch Premium Curated Collections (20 Sets x 20 Movies each) */}
                  <div className="space-y-5 bg-[#080d19]/65 border border-gray-950 p-6 rounded-2xl relative overflow-hidden shadow-2xl">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-gray-900/40 pb-3">
                      <div>
                        <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest font-bold flex items-center gap-1.5">
                          <Sparkles size={11} className="animate-pulse text-emerald-400" />
                          Curated Cinematic Masterpieces
                        </span>
                        <h3 className="text-lg font-sans font-black text-white tracking-tight flex items-center gap-2">
                          CineMatch Gold Collections <span className="text-[11px] font-mono py-0.5 px-2 bg-emerald-950 text-emerald-400 border border-emerald-900/50 rounded-full font-bold">20 Premium Sets</span>
                        </h3>
                        <p className="text-xs text-gray-400 mt-1 max-w-xl">
                          {SET_TAGLINES[selectedMovieSetName]}
                        </p>
                      </div>
                      
                      {/* Set Select Dropdown */}
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-gray-500 uppercase whitespace-nowrap">Active Collection:</span>
                        <select
                          value={selectedMovieSetName}
                          onChange={(e) => setSelectedMovieSetName(e.target.value)}
                          className="bg-[#12192a] border border-gray-850 text-white font-semibold rounded-lg px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-violet-500 transition duration-300"
                        >
                          {MOVIE_SETS_NAMES.map((name) => (
                            <option key={name} value={name}>
                              {name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Movie sets slider pills */}
                    <div className="flex gap-2 pb-2 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-800/80 scrollbar-track-transparent">
                      {MOVIE_SETS_NAMES.map((name) => (
                        <button
                          key={name}
                          onClick={() => setSelectedMovieSetName(name)}
                          className={`flex-shrink-0 px-3.5 py-1.5 rounded-full text-[10px] font-mono font-bold transition-all border ${
                            selectedMovieSetName === name
                              ? "bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30 shadow-lg shadow-emerald-950/20"
                              : "bg-[#090d16] text-gray-500 border-gray-900/50 hover:border-gray-800 hover:text-gray-300"
                          }`}
                        >
                          {name}
                        </button>
                      ))}
                    </div>

                    {/* Display of the selected set's 20 different movies! */}
                    <div className="relative">
                      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {currentSetMovies.slice(0, 10).map((m) => (
                          <MovieCard
                            key={`${selectedMovieSetName}_${m.id}`}
                            movie={m}
                            onSelect={(movie) => setSelectedMovie(movie)}
                            inWatchlist={watchlist.includes(m.id)}
                            onWatchlistToggle={handleWatchlistToggle}
                          />
                        ))}
                      </div>
                      
                      {/* Expand/Collapse to show all 20 movies of the set */}
                      {currentSetMovies.length > 10 && (
                        <div className="mt-8 border-t border-gray-900/40 pt-6">
                          <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-4">
                            Continuing Collection ({currentSetMovies.length - 10} More Matches)
                          </p>
                          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                            {currentSetMovies.slice(10, 20).map((m) => (
                              <MovieCard
                                key={`${selectedMovieSetName}_extra_${m.id}`}
                                movie={m}
                                onSelect={(movie) => setSelectedMovie(movie)}
                                inWatchlist={watchlist.includes(m.id)}
                                onWatchlistToggle={handleWatchlistToggle}
                              />
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 3. Browse Catalog Categorized Genres Filters bar */}
                  <div className="space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-900 pb-3">
                      <h3 className="text-lg font-sans font-bold text-white tracking-tight">
                        Explore Full Cinematic Inventory
                      </h3>

                      {/* Genre sliders */}
                      <div className="flex flex-wrap gap-1">
                        {allGenresList.map((g) => (
                          <button
                            key={g}
                            onClick={() => setSelectedGenreFilter(g)}
                            className={`px-3 py-1.5 rounded-md text-[10px] font-mono font-semibold select-none border transition-all ${selectedGenreFilter === g ? "bg-violet-900/30 text-violet-300 border-violet-800/40" : "bg-transparent text-gray-500 border-transparent hover:text-gray-300"}`}
                          >
                            {g}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                      {filtered.map((m) => (
                        <MovieCard
                          key={m.id}
                          movie={m}
                          onSelect={(movie) => setSelectedMovie(movie)}
                          inWatchlist={watchlist.includes(m.id)}
                          onWatchlistToggle={handleWatchlistToggle}
                        />
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* Analytics tab */}
              {activeTab === "analytics" && (
                <TrendDashboard />
              )}

              {/* Sliders validation predictor tab */}
              {activeTab === "success" && (
                <SuccessPredictor />
              )}

              {/* Relations network map tab */}
              {activeTab === "relations" && (
                <KnowledgeGraph
                  onMovieSelect={(slugId) => {
                    const match = moviesList.find(m => m.id === slugId);
                    if (match) {
                      setSelectedMovie(match);
                    }
                  }}
                />
              )}

              {/* Assistant tab */}
              {activeTab === "assistant" && (
                <AiAssistant currentUser={currentUser} />
              )}

              {/* Social share dashboard Tab */}
              {activeTab === "social" && (
                <SocialHub currentUser={currentUser} movies={moviesList} />
              )}

              {/* Admin configuration catalog Tab */}
              {activeTab === "admin" && (
                <div className="space-y-8 animate-fade-in">
                  <div className="border-b border-gray-900 pb-3 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] font-mono text-violet-400 uppercase uppercase">Admin Workspace Mode</span>
                      <h2 className="text-xl font-display font-bold text-white tracking-tight">Catalog Management Engine</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Add film Form */}
                    <div className="bg-[#0B0F19]/90 border border-gray-800 p-6 rounded-xl flex flex-col justify-between">
                      <form onSubmit={handleCreateMovie} className="space-y-4 font-sans text-xs">
                        <h3 className="text-sm font-semibold text-white uppercase border-b border-gray-900 pb-2">Insert Film Spec</h3>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-gray-500 uppercase block">Movie Title</label>
                            <input
                              type="text"
                              value={newTitle}
                              onChange={(e) => setNewTitle(e.target.value)}
                              placeholder="e.g. Inception"
                              required
                              className="w-full bg-[#111625] border border-gray-800 focus:border-violet-500 rounded px-3 py-2 text-white"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-gray-500 uppercase block">Director Name</label>
                            <input
                              type="text"
                              value={newDirector}
                              onChange={(e) => setNewDirector(e.target.value)}
                              placeholder="e.g. Christopher Nolan"
                              required
                              className="w-full bg-[#111625] border border-gray-800 focus:border-violet-500 rounded px-3 py-2 text-white"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-gray-500 uppercase block">Genre Identifier</label>
                            <select
                              value={newGenres}
                              onChange={(e) => setNewGenres(e.target.value)}
                              className="w-full bg-[#111625] border border-gray-800 rounded px-3 py-2 text-white"
                            >
                              {allGenresList.filter(g => g !== "All").map(g => (
                                <option key={g} value={g}>{g}</option>
                              ))}
                            </select>
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-mono text-gray-500 uppercase block">Main Cast (comma sep)</label>
                            <input
                              type="text"
                              value={newCast}
                              onChange={(e) => setNewCast(e.target.value)}
                              placeholder="DiCaprio, J.K. Simmons"
                              className="w-full bg-[#111625] border border-gray-800 focus:border-violet-500 rounded px-3 py-2 text-white"
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-mono text-gray-500 uppercase block">Plot Outline Synopsis</label>
                          <textarea
                            value={newDesc}
                            onChange={(e) => setNewDesc(e.target.value)}
                            placeholder="Type film narrative details..."
                            className="w-full h-24 bg-[#111625] border border-gray-800 focus:border-violet-500 rounded px-3 py-2 text-white resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2.5 bg-violet-600 hover:bg-violet-500 font-semibold text-white rounded transition duration-300 uppercase font-mono tracking-wider"
                        >
                          Submit to CineMatch Index
                        </button>
                      </form>
                    </div>

                    {/* Film Deletion catalog ledge */}
                    <div className="bg-[#0B0F19]/90 border border-gray-800 p-6 rounded-xl">
                      <h3 className="text-sm font-semibold text-white uppercase border-b border-gray-900 pb-2 mb-4">Evict Movie Catalogs</h3>
                      <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                        {moviesList.map(m => (
                          <div key={m.id} className="flex justify-between items-center bg-[#111625] border border-gray-950 p-2.5 rounded-lg">
                            <span className="text-[12px] font-semibold text-white font-mono">{m.title}</span>
                            <button
                              onClick={() => handleDeleteMovie(m.id)}
                              className="p-1.5 text-gray-500 hover:text-red-500 bg-transparent border-0"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

        </main>
      </div>

      {/* 4. MASTER MOVIE DETAIL GORGEOUS POP-UP MODAL */}
      {selectedMovie && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#080B14] border border-gray-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col">

            {/* Close Button overlay */}
            <button
              onClick={() => setSelectedMovie(null)}
              className="absolute top-5 right-5 z-20 p-2 bg-black/60 border border-gray-800/80 rounded-full text-gray-400 hover:text-white hover:bg-violet-600 transition duration-300"
            >
              <X size={16} />
            </button>

            {/* Cinematic Large Banner inside Modal */}
            <TrailerBackground
              trailerUrl={selectedMovie.trailerUrl}
              backdrop={selectedMovie.backdrop}
              title={selectedMovie.title}
            />

            {/* Modal Body Contents Grid */}
            <div className="p-6 lg:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 z-10 -mt-16">

              {/* Side poster card */}
              <div className="space-y-4">
                <div className="rounded-xl overflow-hidden border border-gray-800 shadow-xl relative aspect-[3/4] bg-black">
                  <img
                    src={selectedMovie.poster}
                    alt={selectedMovie.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Submitting custom rating */}
                <div className="bg-[#0C101A] border border-gray-800 rounded-xl p-4 font-sans text-xs">
                  <h4 className="font-semibold text-white mb-2 uppercase tracking-wide">Write a Review</h4>
                  <form onSubmit={handleReviewSubmit} className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-400 font-mono">My Rating:</span>
                      <RatingStars rating={ratingInput} interactive onRatingChange={(v) => setRatingInput(v)} size={16} />
                    </div>
                    <textarea
                      value={reviewInput}
                      onChange={(e) => setReviewInput(e.target.value)}
                      placeholder="Loved this? Share your reviews, e.g. Brilliant sci-fi pacing..."
                      required
                      className="w-full h-16 bg-[#111625] border border-gray-800 focus:border-violet-500 rounded p-2 text-white resize-none text-[12px] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="w-full py-1.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold rounded uppercase font-mono tracking-widest text-[10px]"
                    >
                      Post Review
                    </button>
                  </form>
                </div>
              </div>

              {/* Core central content facts columns */}
              <div className="md:col-span-2 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-2">
                    <span className="px-2 py-0.5 rounded-full bg-violet-950 text-violet-300 font-semibold border border-violet-800/40">
                      {selectedMovie.genres.join(" / ")}
                    </span>
                    <span className="text-gray-400">{selectedMovie.releaseYear}</span>
                    <span className="text-gray-400">| {selectedMovie.language}</span>
                  </div>

                  <h3 className="text-2xl font-display font-bold text-white tracking-tight mb-2">
                    {selectedMovie.title}
                  </h3>

                  <div className="flex gap-4 items-center">
                    <div className="flex items-center gap-1.5 text-[#FBBC05]">
                      <Star size={16} className="fill-current" />
                      <span className="text-sm font-bold font-mono text-white">{selectedMovie.averageRating}</span>
                      <span className="text-xs text-gray-500 font-mono">({selectedMovie.ratingCount} raters)</span>
                    </div>
                    <div className="text-xs font-mono text-gray-500">
                      Director: <span className="text-violet-300 font-semibold">{selectedMovie.director}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1">Plot Summary</h4>
                  <p className="text-xs text-gray-300 leading-relaxed italic">
                    "{selectedMovie.description}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t border-gray-900 pt-3.5">
                  <div>
                    <h5 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1.5">Lead Cast</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMovie.cast.map(c => (
                        <span key={c} className="bg-gray-900 border border-gray-800 text-gray-300 text-[10px] px-2 py-0.5 rounded">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Pricing compares streaming platforms */}
                  <div>
                    <h5 className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-1.5">Where to Watch</h5>
                    <div className="space-y-1.5">
                      {selectedMovie.streamingPlatforms.map(s => (
                        <div key={s.platform} className="flex justify-between items-center text-[10px] font-mono bg-black/30 p-1 px-2 rounded border border-gray-900">
                          <span className={s.available ? "text-violet-300 font-semibold" : "text-gray-600 line-through"}>{s.platform}</span>
                          <span className="text-gray-500">{s.priceTier}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Simulated Content-Based Similarities TF-IDF Slider and recommendations list */}
                <div className="border-t border-gray-900 pt-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="text-[10px] uppercase font-mono text-violet-400 block font-semibold leading-none">Content-Based ML</span>
                      <h4 className="text-[13px] font-sans font-bold text-white tracking-tight mt-1">
                        TF-IDF & Cosine Similarity Matches
                      </h4>
                    </div>
                    {/* Similarity slider */}
                    <div className="flex items-center gap-1.5 text-xs font-mono">
                      <span className="text-gray-500">K-Neighbors:</span>
                      <input
                        type="range"
                        min="2"
                        max="6"
                        value={similarityLimit}
                        onChange={(e) => setSimilarityLimit(Number(e.target.value))}
                        className="w-16 accent-violet-600 h-1 cursor-pointer bg-gray-800 rounded"
                      />
                      <span className="text-violet-400">{similarityLimit}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {similarMovies.map(({ movie, score }) => (
                      <div
                        key={movie.id}
                        onClick={() => { setSelectedMovie(movie); }}
                        className="bg-[#111625] border border-gray-850 p-2.5 rounded-lg cursor-pointer hover:border-violet-500/40 transition duration-300 relative group overflow-hidden"
                      >
                        <span className="text-[9px] font-mono text-emerald-400 absolute top-2 right-2 bg-black/60 px-1 py-0.5 rounded">
                          Sim: {Math.round(score * 100)}%
                        </span>
                        <div className="aspect-[3/4] w-full overflow-hidden rounded mb-1.5">
                          <img src={movie.poster} alt={movie.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        </div>
                        <h5 className="text-[11px] font-bold text-white truncate text-center group-hover:text-violet-400">{movie.title}</h5>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Audience Reviews Log containing positive/negative sentiment metrics */}
                <div className="border-t border-gray-900 pt-4 space-y-3">
                  <div className="flex justify-between items-center">
                    <h5 className="text-[11px] uppercase font-mono tracking-widest text-gray-400">Audience Critique Logs</h5>

                    {/* Sentiment meter */}
                    {selectedMovie.sentiment && (
                      <div className="flex gap-2 text-[10px] font-mono leading-none">
                        <span className="text-emerald-400">Positive: {selectedMovie.sentiment.positive}%</span>
                        <span className="text-gray-400">Neutral: {selectedMovie.sentiment.neutral}%</span>
                        <span className="text-red-400">Negative: {selectedMovie.sentiment.negative}%</span>
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5 max-h-[140px] overflow-y-auto pr-1">
                    {ratingsList.filter(r => r.movieId === selectedMovie.id).map(r => (
                      <div key={r.id} className="bg-[#111625]/80 p-2 px-3.5 rounded-lg border border-gray-900 text-xs">
                        <div className="flex justify-between items-start mb-1 font-mono">
                          <span className="text-violet-400">@{r.username}</span>
                          <span className={r.sentiment === "Positive" ? "text-emerald-500" : r.sentiment === "Negative" ? "text-red-500" : "text-gray-500"}>
                            {r.sentiment} sentiment
                          </span>
                        </div>
                        <p className="text-gray-300 italic">"{r.reviewText}"</p>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
