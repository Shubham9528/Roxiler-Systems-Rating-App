import { useState } from "react";
import { Star } from "lucide-react";

export default function StarRating({ rating = 0, setRating, readonly = false }) {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const isFilled = (hoverRating || rating) >= star;
        return (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => setRating && setRating(star)}
            onMouseEnter={() => !readonly && setHoverRating(star)}
            onMouseLeave={() => !readonly && setHoverRating(0)}
            className={`${
              readonly ? "cursor-default" : "cursor-pointer hover:scale-110"
            } transition-transform focus:outline-none`}
          >
            <Star
              size={24}
              className={`transition-colors ${
                isFilled 
                  ? "fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" 
                  : "fill-slate-700 text-slate-600"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
