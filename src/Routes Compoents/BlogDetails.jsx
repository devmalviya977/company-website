import React from "react";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import img1 from "../Assets/Blog1.png";
import img2 from "../Assets/Blog2.png";
import img3 from "../Assets/Blog3.png";

// Mock Blog Data
const blogData = [
  {
    id: 1,
    title: "Our Most Popular Blog",
    image: img1,
    description:
      "Harness the power of technology with strategic insights...",
    content:
      "Full details about the popular blog: Harness the power of technology with strategic insights...",
  },
  {
    id: 2,
    title: "Strategy & Planning",
    image: img2,
    description:
      "Strategy and planning details about technology innovations...",
    content:
      "Full details about Strategy & Planning: Understand the essentials of effective planning...",
  },
  {
    id: 3,
    title: "Digital Transformation",
    image: img3,
    description:
      "Exploring the journey of digital transformation and innovations...",
    content:
      "Full details about Digital Transformation: Navigate the digital age with ease...",
  },
];

const BlogDetails = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  // Get the current blog data
  const currentBlog =
    location.state || blogData.find((blog) => blog.id === Number(id));

  // Get the other blogs (exclude the current blog)
  const otherBlogs = blogData.filter((blog) => blog.id !== Number(id));

  // Handle click for other blogs
  const handleClick = (blog) => {
    navigate(`/blog/${blog.id}`, { state: blog });
  };

  return (
    <section className="pt-28 px-4 md:px-10 lg:px-28">
      <h1 className="text-center text-3xl md:text-4xl font-bold py-4 mb-6 border-b-2  border-t-2 border-black">
        BLOG DETAILS
      </h1>

      {/* Current Blog Details */}
      <div className="flex flex-col md:flex-row gap-6 mb-10">
        {/* Image Section */}
        <div className="flex-shrink-0">
          <img
            src={currentBlog.image}
            alt={currentBlog.title}
            className="w-full md:w-[28rem] lg:w-[30rem] h-auto object-cover rounded-md border-2 border-black"
          />
        </div>

        {/* Content Section */}
        <div className="md:w-2/3">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            {currentBlog.title}
          </h2>
          <p className="text-gray-700 text-sm md:text-base">
            {currentBlog.content}
          </p>
        </div>
      </div>

      {/* Other Blogs Section */}
      <div>
        <h2 className="text-xl md:text-2xl font-bold mb-4">Other Blogs</h2>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {otherBlogs.map((blog) => (
            <div
              key={blog.id}
              onClick={() => handleClick(blog)}
              className="cursor-pointer flex flex-col items-start gap-4 p-4 border rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-48 object-cover rounded-md"
              />
              <div>
                <h3 className="text-lg md:text-xl font-bold mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-600 text-sm md:text-base">
                  {blog.description}
                </p>
                <span className="text-blue-600 text-sm font-medium hover:underline mt-2">
                  Read more
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogDetails;
