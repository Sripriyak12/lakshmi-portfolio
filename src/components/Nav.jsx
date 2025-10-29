import React from 'react'

export default function Nav() {
  return (
    <nav className="bg-white/80 backdrop-blur sticky top-0 z-30 shadow-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          {/* Logo Circle */}
          <div className="w-10 h-10 rounded-full header-gradient flex items-center justify-center text-white font-bold">
            LS
          </div>
          {/* Full Name */}
          <div className="font-semibold text-slate-800 text-lg">
            Lakshmi&nbsp;Sripriya
          </div>
        </div>

        {/* Navigation Links */}
        <div className="space-x-4 hidden md:flex">
          <a href="#about" className="hover:text-accent-400">About</a>
          <a href="#skills" className="hover:text-accent-400">Skills</a>
          <a href="#projects" className="hover:text-accent-400">Projects</a>
          <a href="#contact" className="hover:text-accent-400">Contact</a>
        </div>
      </div>
    </nav>
  )
}
