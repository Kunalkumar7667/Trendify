import React from "react";
import { assets } from "../assets/assets";
import "../index.css";

const Hero = () => {
  return (
    <div className="flex flex-col sm:flex-row border border-gray-400">
     
     {/* Hero right side */}
        <img className="w-full sm:w-1/2" src={assets.hero_img} alt="" />
        
      {/* hero left side */}
          <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0">
        <div className="text-[#414141]">
          <div className="flex items-center gap-2">
            <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
            <p className="font-medium text-sm md:text-base lato-regular prata-regular">Fashion Forward. Always</p>
          </div>
          <h1 className="text-3xl sm:py-3 lg:text-5xl leading-relaxed prata-regular">
            Shop Trendify.
          </h1>
          <div className="flex items-center gap-2">
            <p className="font-semibold text-sm md:text-base prata-regular">Stay Trendy</p>
            <p className="w-8 md:w-11 h-[2px] bg-[#414141]"></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
