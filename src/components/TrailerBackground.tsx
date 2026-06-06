import React, { useState, useEffect } from "react";

interface TrailerBackgroundProps {
  trailerUrl?: string;
  backdrop: string;
  title: string;
}

export default function TrailerBackground({ trailerUrl, backdrop, title }: TrailerBackgroundProps) {
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Parse YouTube video ID from standard URLs
  const getYoutubeId = (url?: string): string | null => {
    if (!url) return null;
    const match = url.match(/[?&]v=([^&#]+)/) || url.match(/youtu\.be\/([^&#]+)/) || url.match(/embed\/([^&#]+)/);
    return match && match[1] ? match[1] : null;
  };

  const videoId = getYoutubeId(trailerUrl);

  // Reset loaded status when the movie/trailer changes
  useEffect(() => {
    setVideoLoaded(false);
    if (videoId) {
      // Simulate/trigger load transition smoothly
      const timer = setTimeout(() => {
        setVideoLoaded(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [videoId]);

  return (
    <div className="relative aspect-[16/6] w-full z-0 overflow-hidden bg-black">
      {/* Fallback & Initial Placeholder Static Image */}
      <img
        src={backdrop}
        alt={title}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 z-10 ${
          videoLoaded ? "opacity-25 md:opacity-15" : "opacity-50"
        }`}
        referrerPolicy="no-referrer"
      />

      {/* Embedded YouTube Auto-playing Background Video Component */}
      {videoId ? (
        <div className={`absolute inset-0 w-full h-full pb-[100%] md:pb-0 select-none pointer-events-none transition-opacity duration-1000 ${
          videoLoaded ? "opacity-60" : "opacity-0"
        }`}>
          <iframe
            title={`${title} Background Trailer`}
            className="absolute top-1/2 left-1/2 w-[120%] h-[120%] -translate-x-1/2 -translate-y-1/2 scale-110 pointer-events-none"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&loop=1&playlist=${videoId}&autoplay=1&playsinline=1&enablejsapi=1&rel=0&modestbranding=1&showinfo=0&iv_load_policy=3&fs=0`}
            allow="autoplay; encrypted-media"
            referrerPolicy="no-referrer"
          />
        </div>
      ) : null}

      {/* Modern Vignette Lighting & Cinematic Mask Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#080B14] via-[#080B14]/40 to-transparent z-20" />
      <div className="absolute inset-0 bg-radial-gradient-to-b from-transparent via-[#080B14]/20 to-[#080B14]/80 z-20" />
    </div>
  );
}
