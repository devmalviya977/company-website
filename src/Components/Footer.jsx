import React from "react";
import img1 from "../Assets/Footer Img/Facebook.svg";
import img2 from "../Assets/Footer Img/Instagram.svg";
import img3 from "../Assets/Footer Img/x_logo.svg.svg";

const Footer = () => {
  return (
    <footer className="bg-white text-black py-4 px-4">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start space-y-4 md:space-y-0 px-16 border-b border-gray-30 pb-5">
        {/* Social Media Section */}
        <div className="text-center md:text-left">
          <h2 className="text-base md:text-lg font-normal mb-4">
            We are the social type
          </h2>
          <div className="flex justify-center md:justify-start space-x-4">
            <a href="/" aria-label="Facebook">
              <img
                src={img1}
                alt="Facebook"
                className="w-6 h-6"
              />
            </a>
            <a href="/" aria-label="Instagram">
              <img
                src={img2}
                alt="Instagram"
                className="w-6 h-6"
              />
            </a>
            <a href="/" aria-label="Logo">
              <img
                src={img3}
                alt="Logo"
                className="w-6 h-6"
              />
            </a>
          </div>
        </div>

        <div className="text-center md:text-left">
          <h2 className="text-base md:text-lg font-normal md:mt-12">
          Made with ❤️  form India
          </h2>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
        {/* Contact Us Section */}
        <div>
          <h3 className="text-base md:text-lg font-semibold mb-4">Contact us</h3>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:underline">
                Team
              </a>
            </li>
            <li>
              <a href="/" className="hover:underline">
                Contact the Agency
              </a>
            </li>
            <li>
              <a href="/" className="hover:underline">
                Careers
              </a>
            </li>
          </ul>
        </div>

        {/* Services Section */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4">
              Web Services
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="hover:underline">
                  E-Shop Design
                </a>
              </li>
              <li>
                <a href="/" className="hover:underline">
                  MERN Development
                </a>
              </li>
              <li>
                <a href="/" className="hover:underline">
                  React Development
                </a>
              </li>
              <li>
                <a href="/" className="hover:underline">
                  Landing Pages
                </a>
              </li>
              <li>
                <a href="/" className="hover:underline">
                  Websites
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-base md:text-lg font-semibold mb-4">
              Creative Services
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="hover:underline">
                  Illustration
                </a>
              </li>
              <li>
                <a href="/" className="hover:underline">
                  Logo Design & Branding
                </a>
              </li>
              <li>
                <a href="/" className="hover:underline">
                  UI/UX Designing
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-300 pt-4">
        <p className="text-center text-xs md:text-sm">
          &copy; Copyright 2024 <span className="font-semibold">DA</span> |
          <a href="/" className="hover:underline mx-2">
            Behance
          </a>
          <a href="/" className="hover:underline mx-2">
            Dribbble
          </a>
          <a href="/" className="hover:underline mx-2">
            LinkedIn
          </a>{" "}
          |
          <a href="/" className="hover:underline mx-2">
            Privacy Policy
          </a>{" "}
          |
          <a href="/" className="hover:underline mx-2">
            Environmental Policy
          </a>{" "}
          |
          <a href="/" className="hover:underline mx-2">
            Careers
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
