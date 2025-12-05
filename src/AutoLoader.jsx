// src/AutoLoader.jsx
import React from "react";
import autoVideo from "./assets/grok.mp4";
import logoImg from "./assets/dandera.png";

const AutoLoader = ({ progress = 0 }) => {
  return (
    <div className="fixed inset-0 z-50 bg-white w-screen h-screen">
      {/* STATIC LOGO (does not move) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <img
          src={logoImg}
          alt="Dandera logo"
          className={`object-contain transition-opacity duration-700
            w-[70vw] max-w-sm md:w-[40vw] md:max-w-xl
            ${progress >= 62 ? "opacity-100" : "opacity-0"}`}
        />
      </div>

      {/* MOVING AUTO */}
      <div className="absolute inset-0 flex items-center">
        <div className="relative w-full h-full overflow-hidden">
          <div className="absolute inset-y-0 left-0 flex items-center auto-drive">
            <video
              src={autoVideo}
              autoPlay
              loop
              muted
              playsInline
              className="object-contain drop-shadow-md
                w-[80vw] max-w-sm md:w-[40vw] md:max-w-xl"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutoLoader;
