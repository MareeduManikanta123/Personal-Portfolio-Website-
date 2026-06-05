import React, {useState} from 'react'

export default function Nav(){
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur z-30">
      <a className="sr-only focus:not-sr-only" href="#hero">Skip to content</a>
      <nav aria-label="Primary" className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="text-xl font-bold">Alex Johnson</div>
        <div className="hidden md:flex gap-6">
          <a href="#about" className="hover:underline">About</a>
          <a href="#skills" className="hover:underline">Skills</a>
          <a href="#projects" className="hover:underline">Projects</a>
          <a href="#contact" className="hover:underline">Contact</a>
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>☰</button>
      </nav>
      {open && (
        <div className="md:hidden bg-white px-6 pb-4" role="menu">
          <a className="block py-2" href="#about">About</a>
          <a className="block py-2" href="#skills">Skills</a>
          <a className="block py-2" href="#projects">Projects</a>
          <a className="block py-2" href="#contact">Contact</a>
        </div>
      )}
    </header>
  )
}
