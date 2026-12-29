import React from "react";
import { Heart, Star } from "lucide-react";
import { Link } from "react-router-dom";

const BookItem = ({ book }) => {
  return (
    <div className="relative flex flex-col">
      <Link to={`/book/${book.id.slice(6)}`}>
        <img
          fetchPriority="high"
          className="w-full h-55 md:h-70 object-cover"
          src={book?.cover}
          alt=""
        />
        <div className="mt-4 flex justify-between items-start ">
          <p className="w-3/4 font-semibold">{book?.title}</p>
          <div className="star flex items-center gap-1">
            <Star className="text-yellow-400" size={24} strokeWidth={1.75} />
            <span className="text-sm font-semibold text-gray-500">
              {book?.rating}
            </span>
          </div>
        </div>
        <div className="w-full h-55 md:h-70 bg-black/50 absolute top-0 left-0 opacity-0 hover:opacity-100 transition-all duration-300">
          <button className="absolute right-2.5 top-2.5">
            <Heart
              fill="red"
              className="text-red-600"
              size={24}
              strokeWidth={1.75}
            />
          </button>
        </div>
      </Link>
    </div>
  );
};

export default BookItem;
