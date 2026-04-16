import React from 'react'
import { motion } from 'framer-motion'
import profile1 from '../assets/profile1.jpeg'
import { FaCode, FaLaptopCode, FaRocket, FaUser } from "react-icons/fa";

const aboutInfo = [
  {
    icon: FaCode,
    title: "Frontend Developer",
    description: "Building responsive UI with React & Tailwind"
  },
  {
    icon: FaLaptopCode,
    title: "Full Stack Learning",
    description: "Working with MERN stack projects"
  },
  {
    icon: FaRocket,
    title: "Fast Learner",
    description: "Always exploring new technologies"
  },
  {
    icon: FaUser,
    title: "Problem Solver",
    description: "Love solving DSA & coding challenges"
  }
]

const About = () => {
  return (
    <motion.div
      id="about"
      className="py-20 bg-dark-200 text-white overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-6">
        {/* Title Section */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            About <span className="text-purple">Me</span>
          </h2>
          <p className="text-gray-400 text-center max-w-2xl mx-auto">
            Get to know more about my background, skills, and what drives me as a developer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Image Section */}
          <motion.div 
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative w-full max-w-sm aspect-[4/5] rounded-3xl overflow-hidden border-2 border-purple/20 shadow-2xl">
              <img
                src={profile1}
                alt="Profile"
                className="w-full h-full object-cover"
              />
              {/* Overlay styling for a pro look */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-200/60 to-transparent"></div>
            </div>
          </motion.div>

          {/* Right: Content Section */}
          <motion.div 
            className="lg:col-span-7"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-purple">My Journey & Vision</h3>
            <p className="text-gray-300 leading-relaxed mb-8 text-lg">
              I am a dedicated developer focused on building functional and aesthetically pleasing digital solutions. Currently honing my skills in the MERN stack, I strive to write clean, efficient, and scalable code.
            </p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aboutInfo.map((data, index) => (
                <div 
                  key={index} 
                  className="p-5 bg-dark-300 border border-white/5 rounded-2xl flex items-start space-x-4 hover:border-purple/40 transition-all duration-300 group"
                >
                  <div className="text-purple text-3xl group-hover:scale-110 transition-transform duration-300">
                    <data.icon />
                  </div>
                  <div>
                    <h4 className="font-bold text-white mb-1">{data.title}</h4>
                    <p className="text-gray-400 text-sm">{data.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </motion.div>
  )
}

export default About