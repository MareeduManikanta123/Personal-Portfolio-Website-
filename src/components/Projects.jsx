import React from 'react'
import { motion } from 'framer-motion'

const projects = [
  {title: 'E-Commerce Dashboard', desc: 'A real-time sales analytics dashboard built with React and Framer Motion. Features live charts, responsive design, and smooth animations for a polished UX.', tech: ['React','Tailwind','Framer Motion','Chart.js'], repo: 'https://github.com/alexjohnson/ecommerce-dashboard'},
  {title: 'Portfolio Showcase', desc: 'A personal portfolio website showcasing design and development skills. Includes parallax scrolling, on-scroll animations, and full responsiveness.', tech: ['React','Vite','Tailwind','Framer Motion'], repo: 'https://github.com/alexjohnson/portfolio'},
  {title: 'Task Management App', desc: 'A productivity app with drag-and-drop task management, local storage persistence, and beautiful UI. Optimized for accessibility and mobile devices.', tech: ['React','CSS Modules','Redux','Accessibility'], repo: 'https://github.com/alexjohnson/task-manager'}
]

export default function Projects(){
  return (
    <section id="projects" className="py-16">
      <h2 className="text-2xl font-semibold mb-6">Projects</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article key={p.title} initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.5, delay: i*0.12}} className="bg-white p-6 rounded shadow">
            <h3 className="text-lg font-bold">{p.title}</h3>
            <p className="mt-2 text-gray-700">{p.desc}</p>
            <div className="mt-3 text-sm text-gray-600">Tech: {p.tech.join(', ')}</div>
            <div className="mt-4">
              <a href={p.repo} target="_blank" rel="noreferrer" className="text-indigo-600">View Repo</a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
