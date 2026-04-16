import React from 'react'
import { motion } from 'framer-motion'
// Icons import karein
import { 
  FaHtml5, FaCss3Alt, FaReact, FaNodeJs, FaJs, FaDatabase 
} from "react-icons/fa";
import { 
  SiTailwindcss, SiExpress, SiMysql 
} from "react-icons/si";

const skillsData = [
  {
    icon: FaHtml5,
    title: "HTML5",
    description: "Semantic and accessible web structures.",
    tags: ["Structure", "SEO", "A11y"],
    color: "text-[#E34F26]"
  },
  {
    icon: FaCss3Alt,
    title: "CSS3",
    description: "Advanced styling and responsive layouts.",
    tags: ["Flexbox", "Grid", "Animations"],
    color: "text-[#1572B6]"
  },
  {
    icon: SiTailwindcss,
    title: "Tailwind CSS",
    description: "Utility-first CSS for rapid UI development.",
    tags: ["Utility", "Responsive", "Customization"],
    color: "text-[#06B6D4]"
  },
  {
    icon: FaJs,
    title: "JavaScript",
    description: "Modern ES6+ logic for interactive apps.",
    tags: ["ES6+", "Async", "DOM"],
    color: "text-[#F7DF1E]"
  },
  {
    icon: FaReact,
    title: "React",
    description: "Powerful frontend library for SPAs.",
    tags: ["Hooks", "Context", "Virtual DOM"],
    color: "text-[#61DAFB]"
  },
  {
    icon: SiExpress,
    title: "Express.js",
    description: "Fast, minimalist framework for Node.js.",
    tags: ["Backend", "Rest API", "Middleware"],
    color: "text-gray-400"
  },
  {
    icon: FaNodeJs,
    title: "Node.js",
    description: "Server-side JavaScript runtime environment.",
    tags: ["V8 Engine", "NPM", "Scalability"],
    color: "text-[#339933]"
  },
  {
    icon: SiMysql,
    title: "SQL",
    description: "Relational database management and querying.",
    tags: ["RDBMS", "Queries", "Joins"],
    color: "text-[#4479A1]"
  },
  {
    icon: FaDatabase,
    title: "MongoDB",
    description: "NoSQL database for flexible data storage.",
    tags: ["Mongoose", "NoSQL", "JSON-like"],
    color: "text-[#47A248]"
  }
]

const Skills = () => {
  return (
    <motion.div
      id="skills"
      className="py-24 bg-dark-100 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Technical <span className="text-purple">Proficiency</span>
          </h2>
          <div className="h-1.5 w-20 bg-purple mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            These are the core technologies I use to build high-performance, responsive, and scalable web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skillsData.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="group bg-dark-300/40 border border-white/5 p-8 rounded-3xl backdrop-blur-sm hover:border-purple/50 transition-all duration-300 relative overflow-hidden shadow-xl"
            >
              {/* Subtle Glow Background */}
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple/5 blur-3xl group-hover:bg-purple/10 transition-colors"></div>

              <div className="flex items-center mb-6">
                <div className="p-3 rounded-2xl bg-dark-200 shadow-inner group-hover:scale-110 transition-transform duration-300">
                  <skill.icon className={`w-10 h-10 ${skill.color}`} />
                </div>
                <h3 className="text-2xl font-bold ml-5 group-hover:text-purple transition-colors">
                  {skill.title}
                </h3>
              </div>

              <p className="text-gray-400 mb-8 leading-relaxed">
                {skill.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {skill.tags.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-1.5 bg-dark-200 border border-white/5 rounded-xl text-xs font-medium text-gray-300 group-hover:bg-purple/10 group-hover:text-purple transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Skills