import React from "react";
import gradientImage from "../Assets/LetsTalk.svg"; // Adjust path based on file location
import mailIcon from "../Assets/MailIcon.svg"; // Adjust path based on file location

const ContactUs = () => {
  return (
    <div className="flex flex-col items-center w-full px-6 sm:px-10 lg:px-20 py-10 lg:pt-20">
      {/* Lets Talk SVG */}
      <div className="mb-10 lg:mb-0">
        <img
          src={gradientImage}
          alt=""
          className="w-full sm:w-[40rem] md:w-[50rem] lg:w-[70rem] h-auto"
        />
      </div>

      <div className="flex flex-col lg:flex-row   gap-10 lg:gap-20 justify-between items-center w-full lg:w-[70rem] p-1 sm:p-10 lg:p-20 md:-mt-12 lg:-mt-48 lg:-mb-32">
        {/* Mail Icon */}
        <div className=" lg:m-20m lg:pt-10 hidden md:block">
          <img
            src={mailIcon}
            alt="Mail Icon"
            className="w-32 h-32 sm:w-40 sm:h-40 lg:w-[40rem] lg:h-[40rem]"
          />
        </div>

        {/* Form */}
        <div className=" bg-white p-4  sm:p-6 rounded-lg shadow-lg md:-mt-20  w-full -mt-[2rem]  ">
          <form className="space-y-4 ">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                I am
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Company Name
              </label>
              <input
                type="text"
                placeholder="Your name"
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Your Email
              </label>
              <input
                type="email"
                placeholder="Your Email"
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Service Required
              </label>
              <input
                type="text"
                placeholder="UI/UX Design"
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Budget Required
              </label>
              <input
                type="text"
                placeholder="Your Budget"
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Deep Details About The Project
              </label>
              <textarea
                placeholder="Tell me about your project"
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500 text-sm sm:text-base"
                rows="4"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full py-2 px-4 bg-blue-500 text-white rounded-md shadow-md hover:bg-blue-600 transition text-sm sm:text-base"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
