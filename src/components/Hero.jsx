import React from 'react'
import { motion } from 'framer-motion'
import { Parallax } from 'react-scroll-parallax'

export default function Hero(){
  return (
    <section id="hero" className="pt-20 pb-16">
      <div className="relative overflow-hidden">
        <Parallax speed={-10} className="absolute inset-0 -z-10" aria-hidden="true">
          <div className="bg-gradient-to-br from-indigo-100 via-white to-pink-50 h-80 md:h-96 w-full" />
        </Parallax>

        <div className="max-w-3xl">
          <motion.h1 initial={{y:20, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:0.6}} className="text-4xl md:text-6xl font-bold leading-tight">Hi, I'm Alex Johnson</motion.h1>
          <motion.p initial={{y:20, opacity:0}} whileInView={{y:0, opacity:1}} transition={{duration:0.6, delay:0.15}} className="mt-4 text-lg md:text-xl text-gray-700">Full-stack developer crafting responsive, animated web experiences with React, performance optimization, and modern UI design.</motion.p>
          <motion.div initial={{opacity:0}} whileInView={{opacity:1}} transition={{duration:0.6, delay:0.3}} className="mt-6">
            <a href="#projects" className="inline-block bg-indigo-600 text-white px-5 py-3 rounded-lg shadow">View My Work</a>
            <a href="#contact" className="ml-4 text-indigo-600">Contact</a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
