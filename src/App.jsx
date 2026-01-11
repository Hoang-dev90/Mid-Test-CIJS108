import React, { useState } from "react";
import { ConfigProvider } from "antd";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovieRow from "./components/MovieRow";
import { newReleaseAnime } from "./data/movies";
import "./App.css";

function App() {
  const [selectedMovie, setSelectedMovie] = useState(newReleaseAnime[0]);

  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: "#3b82f6",
          colorBgContainer: "#13151a",
          colorBgElevated: "#13151a",
          colorText: "#ffffff",
          colorTextSecondary: "#9ca3af",
          colorBorder: "#2a2f42",
        },
      }}
    >
      <div className="min-h-screen bg-[#13151a]">
        <Navbar />
        <div className="bg-[#13151a] pb-[80px]">
          <Hero selectedMovie={selectedMovie} />
          <div className="py-8">
            <MovieRow
              title="New Release"
              movies={newReleaseAnime}
              onMovieClick={handleMovieClick}
            />
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
}

export default App;
