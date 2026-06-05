import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="py-16">
      <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
      <p className="text-gray-700 mb-4">I'm always interested in hearing about new projects and opportunities. Feel free to reach out!</p>
      <p className="text-gray-700">Email: <a href="mailto:alex.johnson@example.com" className="text-indigo-600 font-medium hover:underline">alex.johnson@example.com</a></p>
      <p className="mt-2">GitHub: <a href="https://github.com/alexjohnson" target="_blank" rel="noreferrer" className="text-indigo-600 font-medium hover:underline">github.com/alexjohnson</a></p>
      <p className="mt-2">LinkedIn: <a href="https://linkedin.com/in/alexjohnson" target="_blank" rel="noreferrer" className="text-indigo-600 font-medium hover:underline">linkedin.com/in/alexjohnson</a></p>
    </section>
  )
}
