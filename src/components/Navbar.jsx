import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Link } from "react-router-dom";
import logo from "../assets/images/V&H_logo.png";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const { scrollY } = useScroll();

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
        <nav className="relative max-w-[85%] mx-auto flex items-center justify-between py-6 ">
          {/* --- 1. LOGO --- */}
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col leading-none cursor-pointer"
          >
            <Link to={"/"}>
              <div className="text-3xl flex flex-col justify-center align-center font-bold tracking-wider ">
                <span>
                  <img
                    fetchPriority="high"
                    loading="eager"
                    src={logo}
                    alt="V&H-Logo"
                    className="w-15"
                  />
                </span>
              </div>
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
