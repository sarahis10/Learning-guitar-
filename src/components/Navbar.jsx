import React from "react";
import { Link } from "react-router-dom";
import Image5 from "../assets/image 5.png";

const Navbar = () => {
  return (
    <nav className="w-full bg-orange-400 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="text-2xl font-bold text-white">
          <img src={Image5} alt=""className="w-20 h-auto" />
        </div>

        {/* Menu */}
        <ul className="hidden md:flex items-center gap-8 text-white font-medium">
          <li className="cursor-pointer hover:text-black">
            <Link to="/">Home</Link></li>
          <li className="cursor-pointer hover:text-black">
            <Link to="/contact">Contact Us</Link></li>
          <li className="cursor-pointer hover:text-black">
            <Link to="/about">About Us</Link></li>
          <li className="cursor-pointer hover:text-black">
            <Link to="/gallery">Gallery</Link></li>
        </ul>

        {/* Buttons */}
        <div className="flex gap-4">
          <button className="px-4 py-2 bg-white text-orange-500 rounded-lg hover:bg-gray-100">
            <Link to="/login">Login</Link>
          </button>
          <button className="px-4 py-2 border border-white text-white rounded-lg hover:bg-white hover:text-orange-500">
            <Link to="/signup">Sign Up</Link>
          </button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
