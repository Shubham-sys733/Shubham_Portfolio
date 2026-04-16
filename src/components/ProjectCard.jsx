import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const ProjectCard = ({ title, description, image, tech = [], link, github }) => {
  return (
    <div className='group relative bg-[#161616] border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-purple/30 transition-all duration-500 shadow-2xl'>
      
      {/* Image Section with Overlay */}
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className='w-full h-full object-cover transition-transform duration-700 group-hover:scale-110' 
        />
        {/* Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#161616] via-transparent to-transparent opacity-90" />
      </div>

      {/* Content Section */}
      <div className="p-8">
        {/* Tech Tags */}
        <div className='flex flex-wrap gap-2 mb-4'>
          {tech.map((t, i) => (
            <span key={i} className='text-[10px] uppercase tracking-widest font-bold text-purple bg-purple/10 px-3 py-1 rounded-lg border border-purple/20'>
              {t}
            </span>
          ))}
        </div>
        
        <h3 className='text-2xl font-bold mb-3 group-hover:text-purple transition-colors duration-300'>{title}</h3>
        <p className='text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2'>{description}</p>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <a href={link} className='flex-1 py-3 bg-purple text-white text-center rounded-xl font-bold text-sm hover:bg-purple-600 transition-all shadow-lg shadow-purple/20 flex items-center justify-center gap-2'>
            Live <FaExternalLinkAlt size={14} />
          </a>
          <a href={github} className='p-3 bg-white/5 border border-white/10 rounded-xl text-white hover:bg-white hover:text-black transition-all flex items-center justify-center'>
            <FaGithub size={20} />
          </a>
        </div>
      </div>
    </div>
  )
}

export default ProjectCard  