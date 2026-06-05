import React from 'react'
import { motion } from 'framer-motion'

export default function About(){
  return (
    <section id="about" className="py-16">
      <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} transition={{duration:0.6}} className="md:flex md:items-center gap-8">
        <img src="https://images.unsplash.com/photo-1531123414780-f47a8d4cf9f5?auto=format&fit=crop&w=400&q=80&fm=webp" alt="Profile avatar" loading="lazy" className="w-40 h-40 rounded-full object-cover mb-4 md:mb-0" />
        <div>
          <h2 className="text-2xl font-semibold">About Me</h2>
          <p className="mt-3 text-gray-700">I'm a passionate full-stack developer with 3+ years of experience building responsive web applications. I specialize in React, modern CSS, and creating smooth, performant animations that delight users.</p>
          <p className="mt-2 text-gray-700">I'm deeply committed to writing clean, maintainable code and ensuring web accessibility is built-in from the start, not an afterthought.</p>
          <p className="mt-2 text-gray-700">Currently exploring advanced motion libraries and pushing Lighthouse scores to 95+.</p>
        </div>
      </motion.div>
    </section>
  )
}
