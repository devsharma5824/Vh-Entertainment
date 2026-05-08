import React from "react";
import { Link } from "react-router-dom"; 
import logo from "../assets/images/V&H_logo.png";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-black text-white pt-20 pb-10 border-t border-neutral-800 overflow-hidden">
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-white/5 blur-[120px] pointer-events-none"></div>

      <div className="max-w-[85%] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* --- COLUMN 1: BRAND --- */}
          <div className="space-y-6">
            <Link
              to="/"
              className="flex flex-col leading-none cursor-pointer group"
            >
              <div className="text-3xl font-bold tracking-wider flex items-center">
                <span className="text-white text-4xl group-hover:text-gray-400 transition-colors duration-300">
                  <img src={logo} alt="logo" className="w-15" />
                </span>
              </div>
              <span className="text-[10px] tracking-[0.2em] text-gray-400 uppercase group-hover:text-white transition-colors duration-300">
                Entertainment
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed font-serif">
              Crafting visual narratives that resonate. We are the architects of
              modern storytelling, bridging the gap between imagination and
              reality.
            </p>
            <div className="flex space-x-4 pt-2">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-gray-400 hover:bg-white hover:border-white hover:text-black transition-all duration-300"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-gray-400 hover:bg-white hover:border-white hover:text-black transition-all duration-300"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-gray-400 hover:bg-white hover:border-white hover:text-black transition-all duration-300"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-neutral-700 flex items-center justify-center text-gray-400 hover:bg-white hover:border-white hover:text-black transition-all duration-300"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* COLUMN 2*/}
          <div>
            <h3 className="text-lg font-bold mb-6 tracking-wide text-white">
              Quick Links
            </h3>
            <ul className="space-y-4 text-sm text-gray-400">
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Careers", path: "/careers" },
                { name: "Contact Us", path: "/contactus" },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="hover:text-white hover:pl-2 transition-all duration-300 flex items-center"
                  >
                    <span className="mr-2 opacity-0 hover:opacity-100 transition-opacity text-white">
                      •
                    </span>{" "}
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* --- COLUMN 3*/}
          <div>
            <h3 className="text-lg font-bold mb-6 tracking-wide text-white">
              Get in Touch
            </h3>
            <ul className="space-y-6 text-sm text-gray-400">
              <li className="flex items-start space-x-3">
                <MapPin size={20} className="text-white shrink-0 mt-1" />
                <span>
                  123 Creative Avenue, <br />
                  Film City, Mumbai - 400065
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={20} className="text-white shrink-0" />
                <span>+91 98765 43xxx</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={20} className="text-white shrink-0" />
                <span>contact@vhstudios.com</span>
              </li>
            </ul>
          </div>

          {/* --- COLUMN 4-- */}
          <div>
            <h3 className="text-lg font-bold mb-6 tracking-wide text-white">
              Stay Updated
            </h3>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to our newsletter for behind-the-scenes access.
            </p>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-neutral-900 border border-neutral-700 px-4 py-3 text-sm text-white focus:outline-none focus:border-white transition-colors rounded-md placeholder-gray-600"
              />
              <button className="w-full bg-white text-black font-bold text-sm py-3 rounded-md hover:bg-gray-200 transition-colors duration-300 flex items-center justify-center gap-2">
                Subscribe <ArrowRight size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* --- BOTTOM BAR --- */}
        <div className="pt-8 border-t border-neutral-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; 2025 VH Production Studio. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;