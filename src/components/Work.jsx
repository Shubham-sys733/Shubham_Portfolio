import React from 'react'
import { motion } from 'framer-motion'

const workData = [
  {
    role: "Frontend Developer",
    company: "Tech Solutions",
    duration: "Jan 2023 - Present",
    description: "Designed and implemented interactive user interfaces using React.js and Tailwind CSS. Focused on performance optimization and responsive design across all devices."
  },
  {
    role: "Full Stack Developer",
    company: "Web Craft Agency",
    duration: "June 2022 - Dec 2022",
    description: "Developed end-to-end web applications and managed database integration with Node.js and MongoDB. Improved backend API response times by 30%."
  }
];

const Work = () => {
  return (
    <motion.div
      id="experience"
      className="py-24 bg-dark-100 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className='text-4xl font-bold mb-4'>
            Work <span className='text-purple'>Experience</span>
          </h2>
          <div className="h-1.5 w-20 bg-purple mx-auto rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">My professional journey and the companies I've helped grow.</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-purple/30 ml-4 md:ml-0">
            {workData.map((data, index) => (
              <motion.div 
                key={index} 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                className="mb-12 ml-8 relative group"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-dark-100 border-4 border-purple group-hover:bg-purple transition-all duration-300 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
                
                {/* Experience Card */}
                <div className="bg-dark-300/50 backdrop-blur-sm border border-white/5 rounded-3xl p-8 hover:border-purple/40 transition-all duration-300 shadow-xl hover:-translate-y-1">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-2">
                    <div>
                      <h3 className='text-2xl font-bold text-white group-hover:text-purple transition-colors'>{data.role}</h3>
                      <p className='text-purple font-medium mt-1'>{data.company}</p>
                    </div>
                    <span className='px-4 py-1.5 bg-purple/10 text-purple border border-purple/20 rounded-full text-sm font-semibold'>
                      {data.duration}
                    </span>
                  </div>
                  
                  <p className='text-gray-400 leading-relaxed'>
                    {data.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Work