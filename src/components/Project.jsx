import React from 'react'
import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'
import { FaArrowRight } from 'react-icons/fa'

const projectsData = [
  {
    title: "MERN Stack E-Commerce",
    description: "A premium shopping experience with Stripe integration, real-time inventory, and admin dashboard.",
    image: "/profile1.avif", // ✅ Path fixed (Assuming files are in public folder)
    tech: ["React", "Node.js", "MongoDB"],
    link: "#",
    github: "#"
  },
  {
    title: "Real-time Chat App",
    description: "Instant messaging platform with group chats, file sharing and live notifications.",
    image: "/profile2.avif",
    tech: ["Socket.io", "React", "Express"],
    link: "#",
    github: "#"
  },
  {
    title: "AI Image Generator",
    description: "DALL-E inspired tool to generate artistic images from text prompts using OpenAI API.",
    image: "/profile3.avif",
    tech: ["OpenAI", "React", "Tailwind"],
    link: "#",
    github: "#"
  },
  {
    title: "Netflix 2.0",
    description: "High-performance streaming UI with TMDB API integration and Firebase Auth.",
    image: "/profile4.avif",
    tech: ["Next.js", "Firebase", "Tailwind"],
    link: "#",
    github: "#"
  },
  {
    title: "Crypto Dashboard",
    description: "Visualizing live market data with interactive charts and price alerts for 100+ coins.",
    image: "/profile5.avif",
    tech: ["React", "Chart.js", "APIs"],
    link: "#",
    github: "#"
  },
  {
    title: "Task Master Pro",
    description: "A collaborative Kanban board for professional team management and productivity.",
    image: "/profile6.avif",
    tech: ["React", "Framer", "Redux"],
    link: "#",
    github: "#"
  }
];

const Project = () => {
  return (
    <section id="projects" className="py-24 bg-[#0a0a0a] text-white">
      <div className="container mx-auto px-6">
        
        {/* Modern Header */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-purple uppercase tracking-[0.3em] text-sm font-bold"
          >
            Portfolio
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-extrabold mt-4 mb-6"
          >
            Selected <span className='text-purple'>Works</span>
          </motion.h2>
          <div className="h-1.5 w-24 bg-purple mx-auto rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)]"></div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>

        {/* View More Button - Premium Style */}
        <div className="text-center mt-20">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="https://github.com" 
            className='inline-flex items-center gap-3 px-10 py-4 bg-purple/10 border border-purple/30 text-white rounded-full font-bold hover:bg-purple transition-all duration-300 shadow-[0_0_30px_rgba(168,85,247,0.1)]'
          >
            Explore All Projects <FaArrowRight />
          </motion.a>
        </div>

      </div>
    </section>
  )
}

export default Project