import React, { useState } from "react";
import { Link } from "react-router-dom";
import Logo from "../assets/Uzbekistan_Airways_Logo.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-black text-white">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* LOGO */}
        <Link to="/">
          <img className="w-36" src={Logo} alt="Uzbekistan Airways" />
        </Link>

        {/* NAVBAR */}
        <nav className="hidden md:flex gap-6 items-center">
          <ul className="flex gap-5 font-medium">
            <li className="hover:text-gray-200 cursor-pointer text-[15px]">
              <Link to="/">Chipta olish</Link>
            </li>
            <li className="hover:text-gray-200 cursor-pointer text-[15px]">
              <Link to="/hotels">Mehmonxonalar</Link>
            </li>
            <li className="hover:text-gray-200 cursor-pointer text-[15px]">
              Biz haqimizda
            </li>
          </ul>
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-7 w-7"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* MOBILE NAV */}
      {isOpen && (
        <div className="md:hidden bg-black px-6 pb-4">
          <ul className="flex flex-col gap-3 font-medium">
            <li className="hover:text-gray-200 cursor-pointer">
              <Link to="/" onClick={() => setIsOpen(false)}>
                Chipta olish
              </Link>
            </li>
            <li className="hover:text-gray-200 cursor-pointer">
              <Link to="/hotels" onClick={() => setIsOpen(false)}>
                Mehmonxonalar
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;
