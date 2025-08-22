import React, { useState, useEffect } from "react";
import { SparklesText } from "./SparklesText";
import { Link, useNavigate } from "react-router-dom";
// import { NavLink,  } from "react-router-dom";
import { GrGithub } from "react-icons/gr";

const Navbar = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  //   const navigate = useNavigate();
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
          isScrolled
            ? "backdrop-blur-lg bg-white/20 dark:bg-black/20 py-2 shadow-lg border-b border-white/10"
            : "backdrop-blur-sm bg-white/10 dark:bg-black/10 py-4 border-b border-white/5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div
              //   onClick={() => navigate("/")}
              className={`font-bold text-gray-900 dark:text-white transition-all duration-300 drop-shadow-sm ${
                isScrolled ? "text-xl" : "text-2xl"
              }`}
            >
              <SparklesText text="JD-Analyzer" />
            </div>

            {/* Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              <Link
                onClick={() => "/"}
                className="text-gray-800 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 drop-shadow-sm"
              >
                Home
              </Link>
              <Link
                href="#about"
                className="text-gray-800 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 drop-shadow-sm"
              >
                About
              </Link>

              <Link
                href="#contact"
                className="text-gray-800 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 drop-shadow-sm"
              >
                Contact
              </Link>
            </div>

            {/* CTA Button */}
            <div
              className={`transition-all duration-300 ${
                isScrolled ? "scale-90" : "scale-100"
              }`}
            >
              <a href="https://github.com/Ritik-x">
                {" "}
                <GrGithub className="text-3xl animate-ping" />{" "}
              </a>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button className="text-gray-800 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white drop-shadow-sm">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
export default Navbar;
