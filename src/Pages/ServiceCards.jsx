import React from "react";
import img1 from "../Assets/ServicesImg/block.webp.png";
import img2 from "../Assets/ServicesImg/meta-1.jpg.png";
import img3 from "../Assets/ServicesImg/aiml.73031aba1d48185cbda0 1.png";
import img4 from "../Assets/ServicesImg/GameDev.png";
import img5 from "../Assets/ServicesImg/Saleforce.png";
import img6 from "../Assets/ServicesImg/web2.jpg.png";
import img7 from "../Assets/ServicesImg/CustomeDevelop.png";
import img8 from "../Assets/ServicesImg/Marketing.png";

const services = [
  {
    id: 1,
    img: img1,
    title: "Block chain",
    features: ["E-Shop Design", "Web Development", "Landing Pages", "Websites"],
  },
  {
    id: 2,
    img: img2,
    title: "Metaverse",
    features: ["E-Shop Design", "Web Development", "Landing Pages", "Websites"],
  },
  {
    id: 3,
    img: img3,
    title: "Logo Designing",
    features: ["E-Shop Design", "Web Development", "Landing Pages", "Websites"],
  },
  {
    id: 4,
    img: img4,
    title: "Game Development",
    features: ["E-Shop Design", "Web Development", "Landing Pages", "Websites"],
  },
  {
    id: 5,
    img: img5,
    title: "Salesforce",
    features: ["E-Shop Design", "Web Development", "Landing Pages", "Websites"],
  },
  {
    id: 6,
    img: img6,
    title: "Web 2.0",
    features: ["E-Shop Design", "Web Development", "Landing Pages", "Websites"],
  },
  {
    id: 7,
    img: img7,
    title: "Custome App Development",
    features: ["E-Shop Design", "Web Development", "Landing Pages", "Websites"],
  },
  {
    id: 8,
    img: img8,
    title: "Marketing and Growth",
    features: ["E-Shop Design", "Web Development", "Landing Pages", "Websites"],
  },
];

const ServiceCards = () => {
  return (
    <div className="bg-gray-900 py-12 px-6">
      <h2 className="text-center text-white text-lg font-semibold mb-4">Our Services</h2>
      <h3 className="text-center text-white text-4xl font-medium mb-8">
        Provide Exclusive Services
      </h3>
      <p className="text-center text-gray-300 mb-12 max-w-3xl mx-auto">
        We provide end-to-end services, starting from crafting brand strategies and defining brand
        identities to designing and executing communication solutions across a wide spectrum of
        media channels, all seamlessly sourced from a single point of contact.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-20 max-w-7xl mx-auto">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white rounded-lg shadow-lg p-6 mx-10 md:mx-0 flex flex-col items-center text-center"
          >
            <div className="w-44 h-44 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden mb-6">
              <img src={service.img} alt={service.title} className="w-full h-full object-cover" />
            </div>
            <h4 className="text-lg font-semibold mb-4">{service.title}</h4>
            <ul className="text-gray-600 mb-6 space-y-2">
              {service.features.map((feature, index) => (
                <li key={index}>&#8226; {feature}</li>
              ))}
            </ul>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
              Get Start
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceCards;
