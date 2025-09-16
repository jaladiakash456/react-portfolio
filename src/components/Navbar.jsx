import React, { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed w-full bg-black text-white px-6 py-4 flex justify-between items-center z-50">
      <a href="#home" className="text-xl font-bold text-yellow-400">Jaladi Akash Babu</a>
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-yellow-400 text-2xl"
      >
        ☰
      </button>
      <ul
        className={`md:flex gap-6 md:static absolute right-6 top-16 bg-black p-4 rounded-lg ${
          open ? 'block' : 'hidden'
        }`}
      >
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  )
}
