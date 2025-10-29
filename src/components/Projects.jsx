import React from 'react'

const projects = [
  // MERN Stack Projects (Top Priority)
  {
    title: 'ADITI – Credit Risk Management System',
    desc: 'Built a dual-dashboard platform for banks and customers to automate credit risk analysis using psychometric scoring and AI models. Integrated document uploads, real-time status tracking, and Gemini API for predictive scoring.',
    tech: ['React.js', 'Node.js (Express)', 'PostgreSQL', 'Prisma', 'Recharts', 'Gemini API'],
    url: 'https://github.com/Sripriyak12/aditicreditrisk'
  },
  {
    title: 'Phish-Shield – Cybersecurity Toolkit',
    desc: 'Created a cybersecurity toolkit to detect phishing and spam links using Google Safe Browsing API, SSL/WHOIS verification, and Puppeteer automation for live website analysis. Achieved 95% accuracy in detecting malicious URLs.',
    tech: ['Node.js', 'Express.js', 'Google Safe Browsing API', 'Puppeteer', 'SSL/WHOIS'],
    url: 'https://github.com/Sripriyak12/phish-sheild'
  },

  // Spring Boot / AI / IoT Projects
  {
    title: 'Bookstore App – Online Bookstore',
    desc: 'Developed a full-stack e-commerce bookstore platform with shopping cart, role-based authentication, and an admin dashboard for managing products and orders. Designed a scalable architecture handling 1000+ items.',
    tech: ['Spring Boot', 'React.js', 'REST APIs', 'PostgreSQL', 'React Router', 'Axios', 'Bootstrap'],
    url: 'https://github.com/Sripriyak12/Bookstoreapp'
  },
  {
    title: 'Smart Expense Splitter (SES)',
    desc: 'Built a multi-user expense management system with intelligent auto-split algorithms, history tracking, and secure authentication. Backend developed with Spring Boot for reliability and scalability.',
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'REST APIs', 'JWT'],
    url: 'https://github.com/Sripriyak12/SES'
  },
  {
    title: 'Scene2Music – AI-Powered Music Generation',
    desc: 'Engineered an AI pipeline that converts text-based scene descriptions into musical compositions. Utilized T5-Large for text analysis and Text2MIDI for generating real-time music with FluidSynth.',
    tech: ['Python', 'T5 Model', 'Text2MIDI', 'Flask', 'AI/ML'],
    url: 'https://github.com/Sripriyak12/Scene2Music'
  },
  {
    title: 'Dial112 – AI-Based Crime Hotspot FIR Analysis',
    desc: 'Developed an AI-powered pipeline to analyze emergency audio calls and convert them into structured FIRs. Integrated Azure Speech-to-Text, Named Entity Recognition (NER), and Maps API for location intelligence.',
    tech: ['Azure Speech-to-Text', 'NER', 'Maps API', 'Python', 'AI/ML'],
    url: 'https://github.com/Sripriyak12/Dial112'
  }
]

export default function Projects() {
  return (
    <section id="projects" className="my-16 scroll-mt-20">
      <h2 className="text-3xl font-bold text-center mb-10 bg-gradient-to-r from-accent-400 to-cyan-400 text-transparent bg-clip-text drop-shadow-sm">
        Projects
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <div
            key={p.title}
            className={`relative rounded-3xl p-6 shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 ${
              i % 3 === 0
                ? 'bg-pastel-lav'
                : i % 3 === 1
                ? 'bg-pastel-sky'
                : 'bg-pastel-blush'
            }`}
          >
            <h3 className="text-xl font-semibold text-slate-800 mb-2">
              {p.title}
            </h3>

            <p className="text-gray-700 leading-relaxed text-[15px]">
              {p.desc}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((t, j) => (
                <span
                  key={j}
                  className="px-3 py-1 bg-white/70 rounded-full text-xs font-medium text-gray-800 border border-gray-200 shadow-sm"
                >
                  {t}
                </span>
              ))}
            </div>

            <a
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="inline-block mt-5 text-accent-400 font-semibold hover:underline hover:text-accent-500 transition-all"
            >
              🔗 View on GitHub
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}
