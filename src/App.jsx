import React from 'react'
import Nav from './components/Nav'
import Projects from './components/Projects'
import Skills from './components/Skills'
import About from './components/About'
import Contact from './components/Contact'

export default function App(){
  return (<div className='min-h-screen flex flex-col bg-white'>
    <Nav/>
    <header className="header-gradient text-white py-16">
  <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-10">
    {/* Profile Image */}
    <div className="flex-shrink-0">
      <img
  src="/profile.jpg"
  alt="Lakshmi Sripriya"
  className="w-48 h-48 md:w-56 md:h-56 rounded-full border-4 border-white shadow-lg object-cover transform scale-110 hover:scale-115 transition-transform duration-500 ease-out"
/>

    </div>

    {/* Intro Text */}
    <div>
      <h1 className="text-5xl font-extrabold drop-shadow-lg">
        Lakshmi Sripriya Kondeti
      </h1>
      <p className="mt-3 text-lg opacity-90">
        Full-Stack Developer & AI/ML Engineer
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="btn-accent"
        >
          Download Resume
        </a>
        <a
          href="mailto:lakshmisripriya6789@gmail.com"
          className="px-4 py-2 border rounded-lg bg-white/10 hover:bg-white/20"
        >
          Email
        </a>
        <a
          href="https://github.com/Sripriyak12"
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 border rounded-lg bg-white/10 hover:bg-white/20"
        >
          GitHub
        </a>
      </div>
    </div>
  </div>
</header>

    <main className='container mx-auto px-6 py-10 flex-1'>
      <About/><Skills/><Projects/><Contact/>
    </main>
    <footer className='bg-gray-50 py-6 text-center text-sm text-gray-500'>© {new Date().getFullYear()} Lakshmi Sripriya Kondeti — Built with ❤️</footer>
  </div>)
}