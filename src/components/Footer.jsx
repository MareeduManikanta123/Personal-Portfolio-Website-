import React from 'react'

export default function Footer(){
  return (
    <footer className="mt-12 py-6 bg-white border-t">
      <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} Alex Johnson. Built with React, Vite, Tailwind, and Framer Motion.</div>
    </footer>
  )
}
