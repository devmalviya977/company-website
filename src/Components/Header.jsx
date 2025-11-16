import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import logo from "../Assets/logo-shivoas-192-white 1.svg";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null); // Reference to the menu element

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Close the menu if a click occurs outside the menu
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="bg-white shadow-lg fixed top-0 left-0 w-full z-50 my-5">
      <div className="container flex justify-between font items-center pr-4 sm:pr-6 lg:pr-10">
        {/* Logo */}
        <div className="text-2xl font-bold text-white bg-[#1E1E1E] rounded-tr-full rounded-br-full h-16 w-44 flex items-center">
          <Link to="/" className="flex items-center space-x-2">
            <img src={logo} alt="logo" className="w-36 h-24" />
          </Link>
        </div>

        {/* Hamburger Icon */}
        <button
          onClick={toggleMenu}
          className="lg:hidden text-black text-3xl focus:outline-none"
        >
          ☰
        </button>

        {/* Navigation Menu */}
        <nav
          ref={menuRef} // Attach the ref to the nav element
          className={`fixed lg:static top-0 right-0 h-98 lg:h-auto text-center bg-white lg:bg-transparent w-68  lg:w-auto z-40 transform ${
            isMenuOpen ? "translate-x-0" : "translate-x-full"
          } lg:translate-x-0 transition-transform duration-300 ease-in-out lg:flex lg:space-x-8 items-start lg:items-center p-10 lg:p-0`}
        >
          {/* Close Icon for Mobile */}
          <button
            onClick={toggleMenu}
            className="text-black text-2xl absolute top-5 right-5 lg:hidden focus:outline-none"
          >
            ✖
          </button>

          {/* Menu Items */}
          <ul className="flex flex-col lg:flex-row space-y-6 lg:space-y-0 text-center items-center  lg:space-x-8">
            <li>
              <Link
                to="/"
                className="text-gray-700 hover:text-black"
                onClick={toggleMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about-us"
                className="text-gray-700 hover:text-black"
                onClick={toggleMenu}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="text-gray-700 hover:text-black"
                onClick={toggleMenu}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/work"
                className="text-gray-700 hover:text-black"
                onClick={toggleMenu}
              >
                Work
              </Link>
            </li>
            <li>
              <Link
                to="/contact-us"
                className="text-gray-700 hover:text-black"
                onClick={toggleMenu}
              >
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
