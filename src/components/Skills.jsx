import React from 'react'
import { motion } from 'framer-motion'

const skills = [
  {name: 'React', level: 92},
  {name: 'JavaScript (ES6+)', level: 90},
  {name: 'Tailwind CSS', level: 88},
  {name: 'Framer Motion', level: 85},
  {name: 'Next.js', level: 83},
  {name: 'Performance Optimization', level: 87}
]

export default function Skills(){
  return (
    <section id="skills" className="py-16">
      <h2 className="text-2xl font-semibold mb-6">Skills</h2>
      <div className="grid gap-4">
        {skills.map((s) => (
          <motion.div key={s.name} initial={{opacity:0, y:16}} whileInView={{opacity:1, y:0}} transition={{duration:0.5}} className="bg-white p-4 rounded shadow">
            <div className="flex justify-between mb-2">
              <div className="font-medium">{s.name}</div>
              <div className="text-sm text-gray-500">{s.level}%</div>
            </div>
            <div className="w-full bg-gray-200 h-2 rounded overflow-hidden">
              <motion.div className="h-2 bg-indigo-500 origin-left"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.9 }}
                style={{ transformOrigin: 'left' }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
