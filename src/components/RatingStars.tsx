import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  max?: number;
  size?: number;
  interactive?: boolean;
  onRatingChange?: (rating: number) => void;
}

export default function RatingStars({
  rating,
  max = 5,
  size = 18,
  interactive = false,
  onRatingChange
}: RatingStarsProps) {
  return (
    <div className="flex gap-0.5 items-center">
      {Array.from({ length: max }).map((_, idx) => {
        const starIdx = idx + 1;
        const isFilled = starIdx <= rating;
        return (
          <button
            key={idx}
            type="button"
            disabled={!interactive}
            onClick={() => onRatingChange && onRatingChange(starIdx)}
            style={{ width: size, height: size }}
            className={`transition bg-transparent border-0 p-0 ${interactive ? "cursor-pointer hover:scale-125 focus:outline-none" : "cursor-default"}`}
          >
            <Star
              size={size}
              className={`transition ${isFilled ? "fill-[#FBBC05] text-[#FBBC05]" : "text-gray-600 focus:text-[#FBBC05]"}`}
            />
          </button>
        );
      })}
    </div>
  );
}
