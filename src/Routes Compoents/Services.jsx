import React from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation
import image from "../Assets/ServiceCart.png";
import whiteimage from "../Assets/ServicesImg/whitegradient.svg";
import serviceimg from "../Assets/ServicesImg/Servicesimg.png"
import productimg from "../Assets/ServicesImg/productimg.png"

const Services = () => {
  const navigate = useNavigate(); // Initialize the navigate function from React Router

  // Navigate to the Service page
  const handleservice = () => {
    navigate("/service-page"); // Replace "/service-page" with the actual path of your service page
  };

  // Navigate to the Product page
  const handleproduct = () => {
    navigate("/product-page"); // Replace "/product-page" with the actual path of your product page
  };

  return (
    <div
      className="bg-gray-950 flex flex-col py-10 lg:py-24 h-screen px-4 md:px-8 lg:px-24 justify-center"
      style={{
        backgroundImage: `url(${whiteimage})`,
        backgroundPosition: "center",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Heading Section */}
      <div className="text-center mb-10">
        <h2 className="text-white text-lg font-semibold">Our Services</h2>
        <h3 className="text-white text-2xl md:text-4xl font-medium mt-4">
          Provide Exclusive Services
        </h3>
      </div>

      {/* Services Content Section */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-6 lg:gap-10">
        {/* First HoverCart */}
        <div className="w-full md:w-1/3 flex justify-center cursor-pointer " onClick={handleservice}>
          <div className="group relative w-64 h-80 bg-white border-b-[2rem] border-blue-300 rounded-lg shadow-lg overflow-hidden transition-all duration-300">
            {/* Front Content */}
            <div className="absolute inset-0 flex flex-col justify-around items-center py-8 bg-white text-black group-hover:-translate-y-full transition-transform duration-500 ease-in-out">
              <h2 className="text-2xl font-bold mb-2">Service Based</h2>
              <img
                src={serviceimg}
                alt="Cart"
                className="w-20 h-20"
              />
            </div>

            {/* Hover Content */}
            <div className="absolute inset-0 flex flex-col justify-start border-blue-300 border-2 text-black p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
              <h3 className="text-xl font-semibold mb-4">Cart Items</h3>
              <ul className="space-y-2">
                <li>- Item 1</li>
                <li>- Item 2</li>
                <li>- Item 3</li>
                <li>- Item 4</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Image */}
        <div className="w-full md:w-1/3 flex justify-center">
          <img
            src={image}
            alt="Service"
            className="w-32 h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 object-contain animate-spin-slow"
          />
        </div>

        {/* Second HoverCart */}
        <div className="w-full md:w-1/3 flex justify-center cursor-pointer" onClick={handleproduct}>
          <div className="group relative w-64 h-80 bg-white border-b-[2rem] border-yellow-300 rounded-lg shadow-lg overflow-hidden transition-all duration-300">
            {/* Front Content */}
            <div className="absolute inset-0 flex flex-col justify-around items-center py-8 text-black group-hover:-translate-y-full transition-transform duration-500 ease-in-out">
              <h2 className="text-2xl font-bold mb-2">Product Based</h2>
              <img
                src={productimg}
                alt="Cart"
                className="w-20 h-20"
              />
            </div>

            {/* Hover Content */}
            <div className="absolute inset-0 flex flex-col justify-start border-yellow-300 border-2 text-black p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
              <h3 className="text-xl font-semibold mb-4">Cart Items</h3>
              <ul className="space-y-2">
                <li>- Item 1</li>
                <li>- Item 2</li>
                <li>- Item 3</li>
                <li>- Item 4</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
