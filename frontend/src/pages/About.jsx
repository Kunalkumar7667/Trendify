import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/assets";
import OurPolicy from "../components/OurPolicy";

const About = () => {
  return (
    <div>
      <div className="text-2xl text-center pt-8 border-t border-gray-400 ">
        <Title text1={"About"} text2={"Us"} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <div className="flex flex-col justify-center gap-6 md:w2/4 text-gray-600">
          <div className="inline-flex gap-2 items-center mb-1">
            <span className="text-gray-700 font-medium text-[18px]">
              Fashion That Fits Every Generation
            </span>
            <p className="w-4 sm:w-8 h-[1px] sm:h-[2px] bg-gray-700 "></p>
          </div>

          <p>
            At Trendify, we believe fashion should be bold, beautiful, and
            inclusive. Our curated collections for men, women, and kids bring
            the latest trends at affordable prices. Whether you're dressing up
            for a party or keeping it casual, Trendify has your back.
          </p>
          <p>
            Trendify brings you trendy, high-quality fashion for all ages at
            affordable prices. Enjoy a seamless shopping experience with fresh
            styles every season.
          </p>
          <b className="text-gray-800">Our Mission</b>
          <p>
            At Trendify, our mission is to make the latest fashion accessible to
            everyone — men, women, and kids alike. We believe that style is a
            form of self-expression, and everyone deserves to feel confident and
            fashionable without compromising on comfort or quality.
          </p>
        </div>
        <img className="w-1/3 md:max-w[450px]" src={assets.about_img} alt="" />
      </div>

      <div className="text-xl py-4">
        <Title text1={"Why"} text2={"Choose Us"} />
      </div>

      <div className="flex flex-col md:flex-row text-[14px] gap-3 mb-20 ">
        <div className="border border-gray-400 px-10 md:px-16 rounded-lg py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance :</b>
          <p>
            At Trendify, we ensure every piece meets high standards of fabric,
            fit, and finish. With premium materials and strict quality checks,
            you get style that's both durable and comfortable.
          </p>
        </div>
        <div className="border border-gray-400 px-10 md:px-16 rounded-lg py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience :</b>
          <p>
            Trendify offers a smooth shopping experience with an easy-to-use
            website, secure payments, fast delivery, and hassle-free returns.
          </p>
        </div>
        <div className="border border-gray-400 px-10 md:px-16 py-8 rounded-lg sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p>
            we put our customers first. Our dedicated support team is always
            here to help — from product inquiries to post-purchase support —
            ensuring a friendly, fast, and reliable experience
          </p>
        </div>
      </div>

      <OurPolicy />
    </div>
  );
};

export default About;
