import React from 'react'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaGithub, FaLinkedin, FaTwitter, FaDribbble } from 'react-icons/fa'

const Contact = () => {
  return (
    <motion.div
      id="contact"
      className="py-24 bg-dark-100 text-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container mx-auto px-6">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Get In <span className="text-purple">Touch</span>
          </h2>
          <div className="h-1 w-20 bg-purple mx-auto mb-6 rounded-full"></div>
          <p className="text-gray-400 max-w-lg mx-auto">
            Have a project in mind or want to collaborate? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Contact Form Card */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="bg-dark-300/50 p-8 rounded-3xl border border-white/5 backdrop-blur-sm shadow-xl"
          >
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Your Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  className="w-full bg-dark-200 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-purple focus:ring-1 focus:ring-purple transition-all duration-300 placeholder:text-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Email Address</label>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-dark-200 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-purple focus:ring-1 focus:ring-purple transition-all duration-300 placeholder:text-gray-600"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 ml-1">Your Message</label>
                <textarea
                  rows="5"
                  placeholder="Tell me about your project..."
                  className="w-full bg-dark-200 border border-white/10 rounded-xl px-4 py-4 outline-none focus:border-purple focus:ring-1 focus:ring-purple transition-all duration-300 placeholder:text-gray-600 resize-none"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-purple hover:bg-purple-700 text-white font-bold rounded-xl shadow-lg shadow-purple/20 transition-all duration-300 transform hover:-translate-y-1 active:scale-95"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Contact Info Section */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="flex flex-col justify-center"
          >
            <div className="space-y-10">
              {[
                { icon: <FaMapMarkerAlt />, title: "Location", detail: "Lucknow, Integral University" },
                { icon: <FaEnvelope />, title: "Email", detail: "shivshubh360@gmail.com" },
                { icon: <FaPhone />, title: "Phone", detail: "+91 9369245740" }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center group">
                  <div className="w-14 h-14 bg-purple/10 text-purple rounded-2xl flex items-center justify-center text-2xl group-hover:bg-purple group-hover:text-white transition-all duration-300 shadow-lg">
                    {item.icon}
                  </div>
                  <div className="ml-6">
                    <h3 className="text-gray-500 text-sm uppercase tracking-widest font-semibold">{item.title}</h3>
                    <p className="text-xl font-medium text-white">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Media Links */}
            <div className="mt-16 pt-10 border-t border-white/5">
              <h3 className="text-lg font-semibold mb-6">Connect with me</h3>
              <div className="flex gap-4">
                {[
                  { icon: <FaGithub />, color: "hover:bg-green-300", text: "text-white" },
                  { icon: <FaLinkedin />, color: "hover:bg-blue-600", text: "text-[#0077b5]" },
                  { icon: <FaTwitter />, color: "hover:bg-sky-500", text: "text-[#1da1f2]" },
                  { icon: <FaDribbble />, color: "hover:bg-pink-500", text: "text-[#ea4c89]" }
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href="#"
                    className={`w-12 h-12 rounded-xl bg-dark-300 flex items-center justify-center text-xl ${social.text} hover:text-white ${social.color} transition-all duration-300 transform hover:-translate-y-2`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}

export default Contact