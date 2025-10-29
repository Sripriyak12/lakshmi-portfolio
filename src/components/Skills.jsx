import React from 'react'

const skills = [
  'MongoDB', 'Express.js', 'React', 'Node.js',
  'JavaScript', 'TypeScript', 'Python',
  'HTML', 'CSS', 'Tailwind CSS',
  'Git', 'Linux', 'Machine Learning'
]

export default function Skills() {
  return (
    <section id="skills" className="my-16 scroll-mt-20">
      <h2 className="text-3xl font-bold text-center mb-10 bg-gradient-to-r from-accent-400 to-cyan-400 text-transparent bg-clip-text drop-shadow-sm">
        Technical Skills
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {skills.map((skill, i) => (
          <div
            key={i}
            className={`group relative p-5 text-center rounded-2xl bg-white/70 backdrop-blur-md border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${
              i % 3 === 0
                ? 'bg-pastel-lav'
                : i % 3 === 1
                ? 'bg-pastel-sky'
                : 'bg-pastel-blush'
            }`}
          >
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 bg-gradient-to-br from-accent-400/10 to-cyan-400/10 transition-all duration-300"></div>
            <p className="relative font-semibold text-gray-800 text-lg tracking-wide z-10">
              {skill}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
