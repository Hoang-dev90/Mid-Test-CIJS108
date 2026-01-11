import React from "react";

const Hero = ({ selectedMovie }) => {
  return (
    <div className="pt-[80px] px-[50px] pb-12 bg-[#13151a]">
      <div className="max-w-full mx-auto">
        <h1
          className="text-5xl font-bold text-white"
          style={{ marginBottom: "24px" }}
        >
          Explore
        </h1>
        <p
          className="text-gray-600 mb-8"
          style={{ marginBottom: "24px", fontSize: "22px" }}
        >
          What are you gonna watch today ?
        </p>

        <div className="relative w-[1170px] h-[400px] rounded-[12px] overflow-hidden">
          <img
            src={selectedMovie?.image || "/images/Weather With You.png"}
            alt={selectedMovie?.movieName || "Movie"}
            className="w-full h-full object-cover"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.6) 50%, transparent 100%)",
            }}
          ></div>

          <div
            className="absolute"
            style={{
              bottom: "32px",
              left: "32px",
              right: "32px",
              maxWidth: "700px",
              zIndex: 10,
            }}
          >
            <h2
              className="font-bold mb-3"
              style={{
                fontSize: "36px",
                color: "#ffffff",
                lineHeight: "1.2",
                textShadow: "2px 2px 8px rgba(0,0,0,0.8)",
              }}
            >
              {selectedMovie?.movieName || "Weather With You"}
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#e5e7eb",
                lineHeight: "1.6",
                textShadow: "1px 1px 4px rgba(0,0,0,0.8)",
              }}
            >
              {selectedMovie?.description ||
                "Corrupt politicians, frenzied nationalists, and other warmongering forces constantly jeopardize the thin veneer of peace between neighboring countries Ostania and Westalis."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
