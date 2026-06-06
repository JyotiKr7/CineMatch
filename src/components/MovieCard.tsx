import React from "react";
import { Movie } from "../types.ts";
import { Plus, Check, Play, Film, Globe } from "lucide-react";
import RatingStars from "./RatingStars.tsx";

interface MovieCardProps {
  key?: string | number;
  movie: Movie;
  onSelect: (movie: Movie) => void;
  inWatchlist: boolean;
  onWatchlistToggle: (movieId: string, e: React.MouseEvent) => void;
}

export default function MovieCard({
  movie,
  onSelect,
  inWatchlist,
  onWatchlistToggle
}: MovieCardProps) {
  return (
    <div
      id={`movie-card-${movie.id}`}
      onClick={() => onSelect(movie)}
      className="group relative cursor-pointer overflow-hidden rounded-xl bg-[#0B0F19]/90 border border-gray-800/80 hover:border-violet-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-violet-900/25 flex flex-col h-full"
    >
      {/* Popularity Badge */}
      <div className="absolute top-3 left-3 z-10 bg-black/70 backdrop-blur-md border border-gray-800/80 px-2 py-1 rounded-md text-[10px] font-mono tracking-tight font-medium text-violet-400">
        Score: {movie.popularityScore}
      </div>

      {/* Watchlist Toggle */}
      <button
        id={`watchlist-btn-${movie.id}`}
        type="button"
        onClick={(e) => onWatchlistToggle(movie.id, e)}
        className="absolute top-3 right-3 z-10 p-2 rounded-full border border-gray-800 bg-black/60 hover:bg-violet-600 hover:border-violet-500 text-white transition duration-300 backdrop-blur-md"
        title={inWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
      >
        {inWatchlist ? <Check size={14} className="text-emerald-400" /> : <Plus size={14} />}
      </button>

      {/* Poster Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <img
          src={movie.poster}
          alt={movie.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        {/* Play Overlay */}
        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="p-3.5 bg-violet-600 rounded-full text-white shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
            <Play size={18} className="fill-current" />
          </div>
        </div>
      </div>

      {/* Details Container */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Genre Labels */}
          <div className="flex flex-wrap gap-1 mb-2">
            {movie.genres.slice(0, 2).map((g) => (
              <span
                key={g}
                className="text-[9px] font-mono font-medium px-2 py-0.5 rounded-full bg-violet-950/40 text-violet-300 border border-violet-800/30"
              >
                {g}
              </span>
            ))}
          </div>

          <h3 className="text-[14px] font-sans font-semibold tracking-tight text-white group-hover:text-violet-400 transition-colors line-clamp-1">
            {movie.title}
          </h3>

          <div className="flex items-center gap-2 mt-1 mb-3">
            <RatingStars rating={Math.round(movie.averageRating)} size={11} />
            <span className="text-[10px] font-mono text-gray-400 font-semibold">{movie.averageRating}</span>
          </div>
        </div>

        {/* Streaming & Year Footer */}
        <div className="border-t border-gray-900 pt-3 flex items-center justify-between">
          <span className="text-[10px] font-mono text-gray-500">{movie.releaseYear}</span>

          <div className="flex gap-1 items-center">
            {movie.streamingPlatforms.filter((p) => p.available).slice(0, 3).map((plat) => {
              let logoColor = "bg-red-950/40 text-red-400 border-red-900/30";
              if (plat.platform === "Netflix") logoColor = "bg-red-950/40 text-red-500 border-red-900/30";
              else if (plat.platform === "Prime Video") logoColor = "bg-blue-950/40 text-blue-400 border-blue-900/30";
              else if (plat.platform === "Disney+") logoColor = "bg-indigo-950/40 text-indigo-400 border-indigo-900/30";
              else if (plat.platform === "JioHotstar") logoColor = "bg-teal-950/40 text-teal-400 border-teal-900/30";

              return (
                <span
                  key={plat.platform}
                  className={`text-[8px] font-mono font-medium px-1.5 py-0.5 rounded border ${logoColor}`}
                  title={`${plat.platform} - ${plat.priceTier}`}
                >
                  {plat.platform.charAt(0)}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
