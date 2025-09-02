import React from "react";
import { Link } from "react-router-dom";
import { assets } from "../assets/frontend_assets/assets";
const { app_store, play_store } = assets;

const PreFooter = () => {
  return (
    <div className="text-xl md:text-4xl font-semibold md:p-20">
      <h1 className="text-center mb-10">
        For Better Experience Download <br /> Fresh Bites
      </h1>
      <div className="flex justify-center gap-4">
        <Link
          to="https://play.google.com/store/apps/details?id=ahge.busyness.app&hl=en_IN"
          target="_blank"
        >
          <img className="cursor-pointer" src={play_store} alt="Play Store" />
        </Link>
        <Link to="https://www.apple.com/in/app-store/" target="_blank">
          <img className="cursor-pointer" src={app_store} alt="App Store" />
        </Link>
      </div>
    </div>
  );
};

export default PreFooter;
