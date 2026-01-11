import React from "react";
import MovieCard from "./MovieCard";

const MovieRow = ({ title, movies, onMovieClick }) => {
  const filteredMovies = movies.filter(
    (movie) => movie.id >= 2 && movie.id <= 7
  );

  return (
    <div className="mb-12 px-[50px]">
      <h2
        className="text-3xl font-bold mb-6 text-white"
        style={{ marginBottom: "24px", marginTop: "24px" }}
      >
        {title}
      </h2>
      <div className="grid grid-cols-6 gap-[24px]">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onClick={onMovieClick} />
        ))}
      </div>
    </div>
  );
};

export default MovieRow;
