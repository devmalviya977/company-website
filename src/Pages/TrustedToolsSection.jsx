import React from "react";
import img1 from "../Assets/Tools/Html.png";
import img2 from "../Assets/Tools/Figma.png";
import img3 from "../Assets/Tools/React.png";
import img4 from "../Assets/Tools/tailwindcss.png";
import img5 from "../Assets/Tools/AdobiIilu.png";
import img6 from "../Assets/Tools/AdobiPhoto.png";
import img7 from "../Assets/Tools/Hardhat.png";
import img8 from "../Assets/Tools/ether.png";
import img9 from "../Assets/Tools/poli.png";
import img10 from "../Assets/Tools/Wordpress.png";
import video from "../Assets/Video/nocodevid.mp4";

const TrustedToolsSection = () => {
  return (
    <div className=" py-12">
      {/* Video Section */}
      <h2 className="text-center text-4xl font-semibold mb-6 py-4">
        The Result we Provide
      </h2>
      <div className="flex justify-center mb-8">
        <div className="relative w-11/12 max-w-6xl h-96 md:h-[500px] lg:h-[600px]">
          <video
            className="w-full h-full object-cover rounded-lg"
            autoPlay
            loop
            muted
            playsInline
          >
            <source src={video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>

      {/* Trusted Platforms Section */}
      <h2 className="text-center text-4xl font-semibold mb-6 py-8">
        Trusted Platforms and Tools We Use
      </h2>

      <div className="overflow-hidden pl-96">
        <div className="flex space-x-8 animate-marquee gap-24 mb-6">
          <img src={img1} alt="HTML5" className="h-12" />
          <img src={img2} alt="CSS3" className="h-12" />
          <img src={img3} alt="JavaScript" className="h-12" />
          <img src={img4} alt="React" className="h-12" />
          <img src={img5} alt="Tailwind CSS" className="h-12" />
        </div>
        <div className="flex space-x-8 animate-marquee gap-20">
          <img src={img6} alt="Figma" className="h-12" />
          <img src={img7} alt="Adobe Illustrator" className="h-12" />
          <img src={img8} alt="Adobe Photoshop" className="h-12" />
          <img src={img9} alt="Adobe Photoshop" className="h-12" />
          <img src={img10} alt="Adobe Photoshop" className="h-12" />
        </div>
      </div>

      {/* Tailwind Animation Styles */}
      <style>
        {`
    @keyframes marquee {
      0% {
        transform: translateX(0);
      }
      100% {
        transform: translateX(-100%);
      }
    }
    .animate-marquee {
      display: inline-flex;
      animation: marquee 20s linear infinite; /* Adjusted duration from 10s to 20s */
    }
  `}
      </style>
    </div>
  );
};

export default TrustedToolsSection;
