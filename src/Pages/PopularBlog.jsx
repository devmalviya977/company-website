import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import img1 from '../Assets/Blog1.png';
import img2 from '../Assets/Blog2.png';
import img3 from '../Assets/Blog3.png';

const blogData = [
  {
    id: 1,
    title: 'Our Most Popular Blog',
    image: img1,
    description: 'Harness the power of technology with strategic insights. Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    content: 'Full details about the popular blog. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...',
  },
  {
    id: 2,
    title: 'Strategy & Planning',
    image: img2,
    description: 'Effective strategy and planning for businesses. Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    content: 'Full details about Strategy & Planning. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...',
  },
  {
    id: 3,
    title: 'Digital Transformation',
    image: img3,
    description: 'Embracing digital transformation for growth. Lorem ipsum dolor sit amet, consectetur adipiscing elit...',
    content: 'Full details about Digital Transformation. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...',
  },
];

const PopularBlog = () => {
  const navigate = useNavigate();
  const [readMore, setReadMore] = useState({});

  const handleReadMore = (id) => {
    setReadMore((prevState) => ({ ...prevState, [id]: !prevState[id] }));
  };

  const handleClick = (blog) => {
    navigate(`/blog/${blog.id}`, { state: blog });
  };

  return (
    <section className="bg-gray-950 text-white py-12 px-6 lg:pl-40">
      <div className="container mx-auto">
        <h2 className="text-4xl pb-5 font-semibold mb-8 text-center">Our Most Popular Blog</h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Main Blog */}
          <div onClick={() => handleClick(blogData[0])} className="cursor-pointer justify-center">
            <img src={blogData[0].image} alt={blogData[0].title} className="rounded-lg mb-6" />
            <h3 className="text-2xl font-bold mb-2">{blogData[0].title}</h3>
            <p className="text-gray-300 mb-4">
              {readMore[blogData[0].id] ? blogData[0].content : `${blogData[0].description.slice(0, 100)}...`}{' '}
              <span
                className="text-blue-400 hover:underline cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation(); // Prevent triggering onClick for parent
                  handleReadMore(blogData[0].id);
                }}
              >
                {readMore[blogData[0].id] ? 'Show less' : 'Read more'}
              </span>
            </p>
          </div>

          {/* Other Blogs */}
          <div className="space-y-6 ">
            {blogData.slice(1).map((blog) => (
              <div
                key={blog.id}
                onClick={() => handleClick(blog)}
                className="flex items-start space-x-4 cursor-pointer"
              >
                <img src={blog.image} alt={blog.title} className="w-24 h-24 rounded-lg object-cover" />
                <div>
                  <h4 className="text-xl font-bold mb-2">{blog.title}</h4>
                  <p className="text-gray-300">
                    {readMore[blog.id] ? blog.content : `${blog.description.slice(0, 50)}...`}{' '}
                    <span
                      className="text-blue-400 hover:underline cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent triggering onClick for parent
                        handleReadMore(blog.id);
                      }}
                    >
                      {readMore[blog.id] ? 'Show less' : 'Read more'}
                    </span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <h1 className=' text-5xl md:text-7xl mt-10'>keen to<br/>
      work with us? </h1><hr />
    </section>
  );
};

export default PopularBlog;