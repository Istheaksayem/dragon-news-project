import React from "react";
import { FaRegEye, FaStar, FaShareAlt, FaRegBookmark } from "react-icons/fa";
import { Link } from "react-router";

const NewsCard = ({ news }) => {
  const {
    title,
    author,
    rating,
    total_view,
    thumbnail_url,
    details,
    id
    // tags,
  } = news;

  // Format the date nicely
  const date = new Date(author.published_date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });

  return (
    <div className="card bg-base-100 shadow-md gap-5 ml-2 mr-2 rounded-2xl overflow-hidden">
      {/* Author Header */}
      <div className="flex justify-between bg-base-200 items-center p-4 border-b">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt={author.name}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-sm">{author.name}</h2>
            <p className="text-xs text-gray-500">{date}</p>
          </div>
        </div>
       <div className="flex items-center gap-3 text-gray-500">
         <FaRegBookmark className="cursor-pointer hover:text-primary"  />
        <FaShareAlt className="text-gray-500 cursor-pointer hover:text-primary" />
       </div>
      </div>

      {/* News Title */}
      <div className="px-4 pt-3">
        <h2 className="font-bold text-lg leading-snug hover:text-primary cursor-pointer">
          {title}
        </h2>
      </div>

      {/* Image */}
      <figure className="px-4 pt-3">
        <img
          src={thumbnail_url}
          alt="news thumbnail"
          className="w-full rounded-xl"
        />
      </figure>

      {/* Details */}
      <div className="px-4 py-3 text-gray-600 text-sm">
        {details.length > 200 ? (
          <>
            {details.slice(0, 200)}...{" "}
            <Link to={`/news-details/${id}`} className="text-orange-500 font-medium cursor-pointer">
              Read More
            </Link>
          </>
        ) : (
          details
        )}
      </div>

      {/* Footer */}
      <div className="flex justify-between items-center px-4 pb-4">
        <div className="flex items-center gap-1 text-orange-400">
          {[...Array(5)].map((_, i) => (
            <FaStar key={i} className={i < rating.number ? "" : "opacity-30"} />
          ))}
          <span className="text-gray-600 text-sm ml-1">{rating.number}</span>
        </div>

        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <FaRegEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
  );
};

export default NewsCard;
