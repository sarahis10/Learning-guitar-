import React from "react";
import { MdHome, MdEmail } from "react-icons/md";
import { FaInstagram, FaPhoneAlt, FaLinkedinIn, FaFacebook, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-orange-400 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        
        {/* Brand Section */}
        <div>
          <h1 className="text-2xl font-bold text-white mb-4">
            LS Lekan Shobiyi
          </h1>
          <p className="text-sm leading-relaxed">
            Our guitar school offers fun and easy guitar lessons for both kids
            and adults, helping learners build skills and confidence at any level.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h2>
          <ul className="space-y-2">
            {["Home", "About us", "Gallery", "Contact us"].map((link) => (
              <li
                key={link}
                className="hover:text-orange-500 cursor-pointer transition"
              >
                {link}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Contact Us
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <MdHome className="text-orange-500" />
              <span>141, Argosy Way, Newport</span>
            </li>
            <li className="flex items-center gap-3">
              <MdEmail className="text-orange-500" />
              <span>lekanshobiyi@gmail.com</span>
            </li>
            <li className="flex items-center gap-3">
              <FaPhoneAlt className="text-orange-500" />
              <span>07365 514423</span>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Follow Us
          </h3>
          <div className="flex gap-4">
            {[ 
              { icon: <FaInstagram />, link: "https://www.instagram.com/lekanshobiyi/" },
              { icon: <FaLinkedinIn />, link: "https://uk.linkedin.com/in/lekan-shobiyi-79383948" },
              { icon: <FaYoutube />, link: "https://www.youtube.com/@lekanshobiyi/videos" },
              { icon: <FaFacebook />, link: "https://www.facebook.com/Akinolaofficial/videos/prayer-of-jabez-raw-with-lekan-shobiyi-at-ladafidi-music-studiopoj-organicsound/1061090517266824/" }
            ].map((item, index) => (
              <a
                key={index}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-800 text-white hover:bg-orange-500 transition"
              >
                {item.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 text-center py-4 text-sm">
        © {new Date().getFullYear()} LS Lekan Shobiyi. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;