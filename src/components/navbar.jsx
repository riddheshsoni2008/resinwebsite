import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import logo from "../assets/ChatGPT_Image_Mar_21__2026__11_06_06_AM-removebg-preview.png";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const texts = ["Priyanshi Soni", "Resin Artist"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % texts.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/80 backdrop-blur-xl shadow-lg border-b border-white/10"
            : "bg-black/40 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <motion.img
              src={logo}
              className="h-10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            />

            <motion.span
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-white font-semibold text-lg"
            >
              {texts[index]}
            </motion.span>
          </div>

          <a
            href="https://wa.link/icwtx2"
            target="_blank"
            className=" md:block bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-2 rounded-lg text-white hover:scale-105 transition"
          >
            Order Now
          </a>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
