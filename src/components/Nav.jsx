import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const Nav = () => {
  const [open, setOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 z-50 w-full backdrop-blur-lg bg-black/50 border-b border-white/20"
    >
      
      {/* Container FIXED */}
      <div className="max-w-7xl mx-auto h-16 px-4 flex items-center justify-between">
        
        {/* 🔥 Logo Section */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            A
          </div>
          <h1 className="text-lg font-semibold text-white">AdYodha</h1>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-white">
          <Link to="/" className="hover:text-blue-400 transition">Home</Link>
          <Link to="/about" className="hover:text-blue-400 transition">About</Link>
          <Link to="/services" className="hover:text-blue-400 transition">Services</Link>
          <Link to="/contact" className="hover:text-blue-400 transition">Contact</Link>

          <button className="bg-blue-500 px-4 py-1.5 rounded-md hover:bg-blue-600 transition">
            Get Started
          </button>
        </div>

        {/* Mobile Button */}
        <button 
          className="md:hidden text-white text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* 📱 Animated Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black/70 backdrop-blur-lg px-4 pb-4 text-white space-y-3 overflow-hidden"
          >
            <Link to="/" className="block">Home</Link>
            <Link to="/about" className="block">About</Link>
            <Link to="/services" className="block">Services</Link>
            <Link to="/contact" className="block">Contact</Link>

            <button className="w-full bg-blue-500 py-2 rounded-md">
              Get Started
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.nav>
  )
}

export default Nav