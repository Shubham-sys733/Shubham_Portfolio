import React from 'react'
 import Hero  from '../components/Hero';
import About from '../components/About';
import Skills  from '../components/Skills';
import Project from '../components/Project';
import Work from '../components/Work';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import ProjectCard from '../components/ProjectCard';


 const Home = () => {
  return (
    <div>
        <Hero/>
        <About/>
        <Skills/>
        <Project/>
        <ProjectCard/>
        <Work/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default Home;
