import React from "react";
import { useNavigate, Link } from "react-router-dom";
import waterImage from "../Assets/WaterBg.svg";
import button from "../Assets/HeroArrowButton.svg";
import heroImage from "../Assets/home page image.png";

function HeroSection() {
  const navigate = useNavigate(); // Initialize the useNavigate hook

  const handleImageClick = () => {
    navigate("/contact-us");
    console.log("handle click"); // Replace with the desired route
  };

  return (
    <section className="pt-28 w-full">
      <div className="text-center">
        {/* Hero Section */}
        <div className=" lg:pt-10 flex flex-col md:flex-row items-center justify-between w-full  space-y-8 md:space-y-0">
          {/* Text Content */}
          <div className="text-center md:text-left max-w-2xl space-y-6 md:pl-24">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              GLOBAL UI/UX DESIGN AND <br />
              DEVELOPMENT AGENCY
            </h1>
            <p className="text-gray-600 text-sm sm:text-base lg:text-lg">
              From your vision to our masterpiece,
              <br />
              Where creativity meets technology to craft unique digital
              experiences.
            </p>
            <button
              onClick={handleImageClick}
              className="flex space-x-2 px-5 py-3 ml-16 text-white text-sm sm:text-base rounded-lg"
            >
              <img src={button} alt="" className="w-24" />
            </button>
          </div>

          {/* Illustration/Image */}
          <div className="mt-8 md:mt-0 w-full max-w-xs sm:max-w-sm md:max-w-md">
            <img
              src={heroImage}
              alt="Design Illustration"
              className="w-full h-auto cursor-pointer"
            />
          </div>
        </div>

        {/* Blue Water Section */}
        <div className="w-full">
          <img
            src={waterImage}
            alt="Water"
            className="w-full h-40 sm:h-48 object-cover"
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
