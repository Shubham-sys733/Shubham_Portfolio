import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";
// 1. Apni image yahan sahi path se import karein
import profileImg from "../assets/profile1.jpeg"; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav 
      className={`fixed w-full z-[100] transition-all duration-500 px-6 md:px-12 ${
        scrolled ? "py-3 bg-dark-100/90 backdrop-blur-md shadow-2xl border-b border-white/5" : "py-5 bg-transparent"
      }`}
    >
      <div className="container mx-auto flex justify-between items-center">
        
        {/* Logo Section with Profile Image */}
        <a href="#" className="flex items-center space-x-3 group">
          <div className="relative">
            {/* Image Container: Fixed size + overflow hidden is crucial */}
            <div className="w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden border-2 border-purple group-hover:border-white transition-colors duration-300">
              <img 
                src={profileImg} 
                alt="Shubham" 
                className="w-full h-full object-cover object-top" 
              />
            </div>
            {/* Subtle Glow behind image */}
            <div className="absolute inset-0 bg-purple/20 blur-md rounded-full -z-10 group-hover:bg-purple/40 transition-all"></div>
          </div>

          <div className="flex flex-col">
            <span className="text-lg md:text-xl font-bold text-white leading-none">
              Shubham<span className="text-purple">.</span>
            </span>
            <span className="text-[10px] text-gray-400 tracking-tighter uppercase font-medium">Full Stack Dev</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="text-sm font-medium text-gray-300 hover:text-purple transition-all duration-300 relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href="#contact" 
            className="ml-4 px-5 py-2 bg-purple text-white text-sm font-bold rounded-full hover:bg-purple-700 transition-all shadow-lg shadow-purple/20"
          >
            Connect
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white text-3xl focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX className="text-purple" /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 w-full bg-dark-100 border-b border-white/5 md:hidden"
          >
            <div className="flex flex-col items-center py-10 space-y-6">
              {navLinks.map((link, index) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-medium text-white/90 hover:text-purple transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;