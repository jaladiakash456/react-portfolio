import React from 'react'

export default function Hero() {
  return (
    <section id="home" className="h-screen bg-gradient-to-r from-[#1f1c2c] to-[#928dab] flex flex-col justify-center items-center text-center text-white px-4">
      <img src="public\assets\akash img.jpg" alt="Profile" className="w-40 h-40 rounded-full border-4 border-yellow-400 mb-6" loading="lazy" />
      <h1 className="text-4xl font-bold">Hi, I'm <span className="text-yellow-400">Jaladi Akash Babu</span></h1>
      <h4 className="mt-2 text-lg">Full Stack Developer</h4>
      <a href="#contact" className="mt-6 inline-block bg-yellow-400 text-black font-semibold px-6 py-3 rounded hover:bg-yellow-500">Hire Me</a>
    </section>
  )
}