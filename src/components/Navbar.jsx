import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Link } from "react-router-dom";
import logo from "../assets/images/V&H_logo.png";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll();

  // "Smart Scroll" Logic
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();

    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
  });

  // Helper to close menu
  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <motion.div
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={isHidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="w-screen fixed top-0 z-50 bg-black text-white"
      >
        <nav className="relative max-w-[85%] mx-auto flex items-center justify-between px-6 py-6 md:px-12">
          {/* --- 1. LOGO --- */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col leading-none cursor-pointer"
          >
            <Link to={"/"}>
              <div className="text-3xl font-bold tracking-wider ">
                <img
                  fetchPriority="high"
                  loading="eager"
                  src={logo}
                  alt="V&H-Logo"
                  className="w-15"
                />
              </div>
              <span className="hidden md:block text-[10px] tracking-[0.2em] text-gray-300 uppercase group-hover:text-white transition-colors">
                Entertainment
              </span>
            </Link>
          </motion.div>

          {/* --- 2. DESKTOP LINKS --- */}
          <motion.ul
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="hidden lg:flex items-center space-x-8 "
          >
            <li>
              <Link
                className={`duration-300 text-md font-semibold tracking-wide transition-colors hover:text-neutral-500`}
                to={"/"}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                className={` duration-300 text-md font-semibold tracking-wide transition-colors hover:text-neutral-500`}
                to={"/about"}
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                className={` duration-300 text-md font-semibold tracking-wide transition-colors hover:text-neutral-500`}
                to={"/services"}
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                className={` duration-300 text-md font-semibold tracking-wide transition-colors hover:text-neutral-500`}
                to={"/careers"}
              >
                Careers
              </Link>
            </li>

            {/* DROPDOWN */}
            <li className="relative group h-full py-2">
              <span
                className={` duration-300 cursor-pointer flex items-center gap-1 text-md font-semibold tracking-wide transition-colors hover:text-neutral-500`}
              >
                More
                <ChevronDown
                  size={14}
                  className="transition-transform duration-300 group-hover:rotate-180"
                />
              </span>
              <div className="absolute left-0 top-full pt-4 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                <div className="bg-black/95 backdrop-blur-xl border border-white/20 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col p-2">
                  {["Privacy Policy"].map((item, index) => (
                    <Link
                      key={index}
                      to={"/"}
                      className={`px-4 py-3 text-md font-medium text-gray-300 hover:bg-white/10 rounded-lg transition-all flex items-center justify-between group/item`}
                    >
                      {item}
                      <ChevronDown
                        size={16}
                        className="opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all text-[#fff] -rotate-90"
                      />
                    </Link>
                  ))}
                </div>
              </div>
            </li>
          </motion.ul>

          {/* --- 3. CONTACT BUTTON --- */}
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="hidden md:block"
          >
            <Link
              className={`duration-300 text-md font-semibold tracking-wide transition-colors hover:text-black hover:bg-white border hover:border-white px-4 py-2`}
              to={"/contactus"}
            >
              Contact Us
            </Link>
          </motion.div>

          {/* Mobile Menu Icon */}
          <button
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </nav>
      </motion.div>

      {/* --- MOBILE MENU OVERLAY --- */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/95 flex flex-col items-center justify-center space-y-8 md:hidden animate-fadeIn text-white">
          <Link
            to={"/"}
            onClick={closeMenu}
            className="text-xl font-bold hover:text-neutral-500"
          >
            Home
          </Link>
          <Link
            to={"/about"}
            onClick={closeMenu}
            className="text-xl font-bold hover:text-neutral-500"
          >
            About Us
          </Link>
          <Link
            to={"/services"}
            onClick={closeMenu}
            className="text-xl font-bold hover:text-neutral-500"
          >
            Services
          </Link>
          <Link
            to={"/careers"}
            onClick={closeMenu}
            className="text-xl font-bold hover:text-neutral-500"
          >
            Careers
          </Link>
          <Link
            to={"/contactus"}
            onClick={closeMenu}
            className="text-xl font-bold hover:text-neutral-500"
          >
            Contact Us
          </Link>
        </div>
      )}
    </>
  );
};

export default Navbar;
