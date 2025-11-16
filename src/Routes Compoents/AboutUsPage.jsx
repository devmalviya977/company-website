import React from "react";
import TeamVector from "../Assets/AboutUsImage/about-image 1.png"; // Replace with your vector file path
import TeamVector2 from "../Assets/AboutUsImage/stepbystep.png"; // Replace with your vector file path
import img1 from "../Assets/AboutUsImage/image1.png"; // Replace with your first image path
import img2 from "../Assets/AboutUsImage/image2.png"; // Replace with your second image path

const AboutUsPage = () => {
  return (
    <div className=" bg-white mt-16 text-white py-8 ">
      <h1 className=" bg-[#242424] text-2xl md:text-7xl p-4 ">
        keen to
        <br />
        Know More About Us..?
        <hr />
      </h1>
     

      <div className="bg-[#D2FCFF] pt-36 pb-16 m-5 ">
        {/* Header Section */}
        <div className="max-w-screen-lg mx-auto text-center px-6 md:px-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            We’re a creative team dedicated to bringing your ideas to life
          </h1>
          <p className="text-gray-700 text-sm md:text-base mb-8 leading-relaxed">
            With years of experience in the industry, we have helped businesses
            from various industries build strong and impressive online
            presences.
          </p>
        </div>

        {/* Illustration */}
        <div className="flex justify-center -mb-32">
          <img
            src={TeamVector}
            alt="Creative team illustration"
            className="w-full max-w-xs sm:max-w-sm md:max-w-lg"
          />
        </div>

        {/* Adding Values Section */}
        <div className="px-6 py-12 md:px-20 lg:px-40 pt-44 bg-white text-gray-800">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              Adding values to your business, making it Worthy
            </h1>
            <p className="text-lg leading-relaxed">
              Elevate your IT company’s online presence with our expert
              marketing agency. Specializing in digital strategies tailored for
              tech firms, we offer comprehensive solutions to boost your brand
              visibility and drive growth. From SEO and content marketing to PPC
              advertising and social media management, we have the expertise to
              maximize your online impact. With a focus on measurable results
              and ROI, our agency ensures your marketing budget is utilized
              effectively. Stay ahead of the competition with cutting-edge
              strategies and innovative campaigns crafted by our experienced
              team. Partner with us and unlock the full potential of your IT
              business in today’s digital landscape. Contact us now to elevate
              your marketing game and achieve your business objectives.
            </p>
          </div>
          <div className="text-center mb-12">
            <h2 className="text-xl italic font-semibold">The-shivoas</h2>
          </div>
          <div className="flex justify-center">
            <img
              src={TeamVector2}
              alt="Step-by-step process"
              className="w-full max-w-3xl"
            />
          </div>
        </div>

        {/* Our Mission Section */}
        <div className="px-6 py-12 md:px-20 lg:px-40 bg-white text-gray-800">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h1>
            <p className="text-lg leading-relaxed">
              We believe that good design is the key to online success. That’s
              why we are committed to providing attractive and functional
              designs to each of our clients. From user-friendly responsive
              designs to sophisticated e-commerce solutions, we offer services
              that can be tailored to the unique needs of your business.
            </p>
          </div>

          {/* Mission Content Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            {/* Image 1 */}
            <div className="rounded-lg overflow-hidden shadow-md">
              <img
                src={img1}
                alt="Team Meeting"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Central Content */}
            <div className="bg-[#D2FCFF]  text-center h-[30rem] p-8 rounded-lg shadow-md flex flex-col justify-center">
              <h2 className="text-2xl font-semibold mb-4">
                Partner with Us for Digital Success
              </h2>
              <p className="text-lg mb-6">
                Contact us to kickstart your journey towards an outstanding
                online presence.
              </p>
              <button className="px-6 py-2 border border-blue-500 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white transition duration-200">
                Let’s Talk
              </button>
            </div>

            {/* Image 2 */}
            <div className="rounded-lg overflow-hidden shadow-md">
              <img
                src={img2}
                alt="Presentation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUsPage;
