import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-black text-gray-400 text-center py-6">
      <p>&copy; {new Date().getFullYear()} Jaladi Akash Babu | Full Stack Developer</p>
      <div className="mt-2 flex justify-center gap-4">
        <a href="#" className="text-yellow-400 hover:text-white">GitHub</a>
        <a href="#" className="text-yellow-400 hover:text-white">LinkedIn</a>
        <a href="mailto:jaladiakash89@gmail.com" className="text-yellow-400 hover:text-white">Email</a>
      </div>
    </footer>
  )
}