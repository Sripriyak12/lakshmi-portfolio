import React from 'react'

export default function About() {
  return (
    <section id="about" className="my-16 scroll-mt-20 relative">
      <div className="card p-8 rounded-3xl shadow-md border border-accent-300/30 bg-gradient-to-br from-pastel-sky via-white to-pastel-lav relative overflow-hidden">
        
        {/* Soft gradient glow */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_left,_#7C3AED,_transparent_60%)] pointer-events-none"></div>

        <h2 className="text-3xl font-bold mb-5 text-accent-400 drop-shadow-sm text-center md:text-left">
          About Me
        </h2>

        <p className="text-gray-700 leading-relaxed text-lg">
          I'm <span className="font-semibold text-accent-500">Lakshmi Sripriya Kondeti</span>, 
          a passionate <span className="text-accent-400 font-semibold">MERN Stack Developer</span> and 
          <span className="text-accent-400 font-semibold"> AI/ML Engineer</span> who enjoys crafting efficient, 
          scalable, and user-friendly applications. My expertise spans across 
          <span className="text-accent-400 font-semibold"> MongoDB, Express.js, React, and Node.js</span>, 
          with a deep interest in integrating machine learning into web ecosystems.
        </p>

        <p className="text-gray-700 mt-4 leading-relaxed">
          I believe in building intuitive interfaces backed by strong technical architecture. 
          I’m continuously exploring new technologies to create digital solutions 
          that blend creativity, logic, and impactful user experience.
        </p>
      </div>
    </section>
  )
}
