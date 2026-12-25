import { FaRegStar, FaStar, FaStarHalfAlt } from 'react-icons/fa';

export function Stars({ rating, size = 16 }: { rating: number; size?: number }) {
  return (
    <span role="img" aria-label={`${rating.toFixed(1)} out of 5 stars`} className="inline-flex gap-0.5 text-[#ffa800]">
      {[1, 2, 3, 4, 5].map((star) => {
        const Star = rating >= star - 0.25 ? FaStar : rating >= star - 0.75 ? FaStarHalfAlt : FaRegStar;
        return <Star key={star} size={size} />;
      })}
    </span>
  );
}

