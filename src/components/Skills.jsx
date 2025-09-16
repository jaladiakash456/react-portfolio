import React from 'react'

const SKILLS = ['HTML','CSS','JavaScript','React.js','Python','Django','MySQL','MongoDB','Git & GitHub']

export default function Skills() {
  return (
    <section id="skills" className="bg-gray-100 py-20 px-4">
      <h2 className="text-center text-3xl font-bold mb-8 uppercase">Skills</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {SKILLS.map(skill => (
          <div key={skill} className="bg-white shadow rounded-lg p-6 text-center font-semibold hover:-translate-y-1 transition">
            {skill}
          </div>
        ))}
      </div>
    </section>
  )
}