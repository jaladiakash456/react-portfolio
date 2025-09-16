import React from 'react'

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-100 py-20 px-4">
      <h2 className="text-center text-3xl font-bold mb-8 uppercase">Contact Me</h2>
      <form className="max-w-md mx-auto flex flex-col gap-4">
        <input type="text" placeholder="Your Name" required className="border p-3 rounded" />
        <input type="email" placeholder="Your Email" required className="border p-3 rounded" />
        <textarea rows="5" placeholder="Your Message" required className="border p-3 rounded" />
        <button type="submit" className="bg-yellow-400 px-6 py-3 font-semibold rounded hover:bg-yellow-500">Send Message</button>
      </form>
    </section>
  )
}