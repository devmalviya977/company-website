import React from "react";
import img1 from "../Assets/AboutUs.svg";

const WhoWeAre = () => {
  return (
    <section className="p-8 flex flex-col lg:flex-row items-center justify-around gap-10 md:gap-44 px-14 md:px-20 lg:px-40 ">
      {/* Text Section */}
      <div className="w-full  text-center lg:text-left">
        <h2 className="text-4xl md:text-4xl font-bold mb-4">
          <span className="text-black">Who we are?</span>
        </h2>
        <p className="text-lg md:text-xl font-medium mb-6 text-gray-600">
          We empower brands to succeed in the digital world
        </p>
        <button className="inline-block border border-black py-2 px-6 rounded-full font-medium hover:bg-black hover:text-white transition duration-200">
          Read More
        </button>
        <p className="text-gray-700 mt-6 text-base md:text-lg leading-relaxed">
          At <span className="font-semibold text-black">DeshtiTech</span>, we
          are more than just a team. We combine expertise in design,
          development, and psychology to deliver measurable business outcomes
          for growing startups and established companies. With a perfect blend
          of creativity and technology, we transform ideas into impactful and
          memorable digital solutions.
        </p>
      </div>

      {/* Illustration */}
      <div className="w-full lg:w-[30rem] flex justify-center">
        <img
          src={img1}
          alt="Plant growing with coins"
          className="w-full max-w-sm md:max-w-md"
        />
      </div>
    </section>
  );
};

export default WhoWeAre;
