import React, { useState } from "react";

const MovieCard = ({ movie, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    onClick(movie);
  };

  return (
    <div
      className="relative rounded-lg overflow-hidden cursor-pointer transition-transform duration-300 hover:scale-105"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      style={{ width: "170px" }}
    >
      <div className="relative h-[320px]">
        <img
          alt={movie.movieName}
          src={movie.image}
          className="w-full h-full object-cover rounded-[12px]"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <p className="text-gray-400 text-sm mb-1">Episode {movie.episode}</p>
          <h3 className="text-white font-semibold text-base">
            {movie.movieName}
          </h3>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
