import React from 'react'

const PROJECTS = [
  { title: 'Portfolio Website', desc: 'A responsive personal portfolio showcasing my skills and work.' },
  { title: 'Cab Booking System', desc: 'Full stack application for booking and managing cab services.' },
  { title: 'E-commerce App', desc: 'Online shopping platform built using the MERN stack.' }
]

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4">
      <h2 className="text-center text-3xl font-bold mb-8 uppercase">Projects</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {PROJECTS.map(p => (
          <article key={p.title} className="bg-white shadow rounded-lg p-6 hover:-translate-y-1 transition">
            <h5 className="text-xl font-semibold mb-2">{p.title}</h5>
            <p className="text-gray-600">{p.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}