import React, { useState, useEffect } from "react";

const PortfolioGallery = () => {
  const initialProjects = [
    {
      name: "Interlink",
      category: "Branding",
      image: "interlink.png",
      link: "#",
    },
    {
      name: "Responsible Kids Earn",
      category: "Web Design",
      image: "responsible-kids.png",
      link: "#",
    },
    {
      name: "Ninja Art",
      category: "Product Design",
      image: "ninja-art.png",
      link: "#",
    },
    {
      name: "Vedic Chat",
      category: "UX Design",
      image: "vedic-chat.png",
      link: "#",
    },
    {
      name: "Aqua Investment",
      category: "Branding",
      image: "aqua-investment.png",
      link: "#",
    },
    {
      name: "Mangalore Billboard",
      category: "Typography",
      image: "mangalore.png",
      link: "#",
    },
    {
      name: "Zedtail",
      category: "Web Design",
      image: "zedtail.png",
      link: "#",
    },
    {
      name: "Future Tech",
      category: "Web Design",
      image: "future-tech.png",
      link: "#",
    },
    {
      name: "Electronics",
      category: "Web Design",
      image: "electronics.png",
      link: "#",
    },
  ];

  const categories = [
    "All",
    ...new Set(initialProjects.map((project) => project.category)),
  ];

  // Load projects from localStorage if available
  const [projectsState] = useState(() => {
    const savedProjects = localStorage.getItem("projects");
    return savedProjects ? JSON.parse(savedProjects) : initialProjects;
  });

  const [selectedCategory, setSelectedCategory] = useState("All");

  useEffect(() => {
    // Save projects state to localStorage whenever it updates
    localStorage.setItem("projects", JSON.stringify(projectsState));
  }, [projectsState]);

  const filteredProjects =
    selectedCategory === "All"
      ? projectsState
      : projectsState.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <div className="px-4 sm:px-8 lg:px-20 bg-gray-950 py-8 sm:py-12">
      {/* Header Section */}
      <header className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl text-white font-bold">Portfolio Gallery</h2>
        <p className="text-blue-500 text-sm sm:text-base">
          #Good digital presence is good business
        </p>
        <h1 className="text-3xl sm:text-4xl text-white font-bold mb-4">
          Explore the unique world of our creations.
        </h1>
        <p className="text-base sm:text-lg text-gray-200">
          Discover exceptional work from our talented team, ready to bring your
          next project to life.
        </p>
      </header>

      {/* Category Bar */}
      <div className="flex flex-wrap justify-center mb-6 sm:mb-8">
        {categories.map((category, index) => (
          <button
            key={index}
            className={`px-3 py-1.5 sm:px-4 sm:py-2 mx-1 sm:mx-2 mb-2 sm:mb-0 text-xs sm:text-sm font-medium border rounded-lg transition-all duration-300 ${
              selectedCategory === category
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
            }`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Gallery Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
        {filteredProjects.map((project, index) => (
          <div
            key={index}
            className="group relative overflow-hidden rounded-lg shadow-lg bg-white hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-48 sm:h-60 object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="p-3 sm:p-4">
              <h3 className="text-lg sm:text-xl font-semibold mb-2">{project.name}</h3>
              <p className="text-xs sm:text-sm text-gray-500">{project.category}</p>
              <a
                href={project.link}
                className="mt-2 inline-block text-blue-500 hover:text-blue-700 font-medium text-xs sm:text-sm"
              >
                View Project
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioGallery;
