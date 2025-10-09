"use client";
import React, { useEffect, useState } from 'react';

export default function Footer(){
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-black text-gray-300 mt-12">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Left column - Profile */}
        <div>
          <h3 className="text-white font-bold text-lg">Sudhari Dayarathna</h3>
          <p className="mt-2 text-sm text-gray-400">Professional solutions for your digital needs. Web development, mobile applications, and UI/UX design.</p>
          <div className="mt-4 flex gap-3">
            <a href="https://linkedin.com/in/sudhari-dayarathna" target="_blank" rel="noreferrer" className="p-2 rounded-lg text-blue-500 hover:text-blue-300 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.268c-.966 0-1.75-.791-1.75-1.767s.784-1.767 1.75-1.767 1.75.791 1.75 1.767-.784 1.767-1.75 1.767zm13.5 11.268h-3v-5.604c0-1.337-.025-3.055-1.863-3.055-1.863 0-2.15 1.453-2.15 2.956v5.703h-3v-10h2.881v1.367h.041c.401-.762 1.379-1.563 2.839-1.563 3.037 0 3.599 2.001 3.599 4.602v5.594z"/></svg>
            </a>
            <a href="https://github.com/sudhari-dayarathna" target="_blank" rel="noreferrer" className="p-2 rounded-lg text-blue-500 hover:text-blue-300 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.11.82-.26.82-.577 0-.285-.01-1.04-.016-2.04-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.744.083-.729.083-.729 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.805 1.305 3.49.998.108-.776.42-1.305.76-1.605-2.665-.305-5.466-1.335-5.466-5.93 0-1.31.468-2.382 1.235-3.22-.135-.304-.54-1.527.105-3.176 0 0 1.005-.322 3.3 1.23a11.5 11.5 0 013.003-.404c1.02.005 2.045.138 3.003.404 2.28-1.552 3.285-1.23 3.285-1.23.645 1.65.24 2.872.12 3.176.765.838 1.23 1.91 1.23 3.22 0 4.61-2.805 5.62-5.475 5.915.43.37.81 1.096.81 2.21 0 1.595-.015 2.875-.015 3.27 0 .315.21.697.825.575C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12z"/></svg>
            </a>
            <a href="https://wa.me/94783019629" target="_blank" rel="noreferrer" className="p-2 rounded-lg text-blue-500 hover:text-blue-300 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M20.52 3.48A11.94 11.94 0 0012 0C5.373 0 0 5.373 0 12c0 2.137.558 4.126 1.532 5.87L0 24l6.286-1.645A11.947 11.947 0 0012 24c6.627 0 12-5.373 12-12 0-3.204-1.246-6.163-3.48-8.52zM12 21.6c-1.36 0-2.693-.323-3.88-.934l-.277-.143-3.734.977.997-3.64-.146-.29A9.6 9.6 0 012.4 12c0-5.298 4.302-9.6 9.6-9.6 5.298 0 9.6 4.302 9.6 9.6 0 5.298-4.302 9.6-9.6 9.6z"/></svg>
            </a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer" className="p-2 rounded-lg text-blue-500 hover:text-blue-300 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.17.056 1.97.246 2.43.415a4.92 4.92 0 011.77 1.035 4.92 4.92 0 011.035 1.77c.169.46.359 1.26.415 2.43.058 1.266.07 1.645.07 4.85s-.012 3.584-.07 4.85c-.056 1.17-.246 1.97-.415 2.43a4.92 4.92 0 01-1.035 1.77 4.92 4.92 0 01-1.77 1.035c-.46.169-1.26.359-2.43.415-1.266.058-1.645.07-4.85.07s-3.584-.012-4.85-.07c-1.17-.056-1.97-.246-2.43-.415a4.92 4.92 0 01-1.77-1.035 4.92 4.92 0 01-1.035-1.77c-.169-.46-.359-1.26-.415-2.43C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.85c.056-1.17.246-1.97.415-2.43a4.92 4.92 0 011.035-1.77A4.92 4.92 0 015.393 1.648c.46-.169 1.26-.359 2.43-.415C8.416 1.175 8.796 1.163 12 1.163zM12 0C8.736 0 8.332.013 7.052.072 5.77.131 4.742.347 3.9.74A7.918 7.918 0 00.74 3.9C.347 4.742.131 5.77.072 7.052.013 8.332 0 8.736 0 12c0 3.264.013 3.668.072 4.948.059 1.282.275 2.31.668 3.152.393.842.93 1.515 1.602 2.187.672.672 1.345 1.209 2.187 1.602.842.393 1.87.609 3.152.668C8.332 23.987 8.736 24 12 24s3.668-.013 4.948-.072c1.282-.059 2.31-.275 3.152-.668.842-.393 1.515-.93 2.187-1.602.672-.672 1.209-1.345 1.602-2.187.393-.842.609-1.87.668-3.152.059-1.28.072-1.684.072-4.948s-.013-3.668-.072-4.948c-.059-1.282-.275-2.31-.668-3.152-.393-.842-.93-1.515-1.602-2.187-.672-.672-1.345-1.209-2.187-1.602-.842-.393-1.87-.609-3.152-.668C15.668.013 15.264 0 12 0z"/></svg>
            </a>
          </div>
          <ul className="mt-4 space-y-2 text-gray-400">
            <li className="flex items-center gap-3">
              <span className="text-blue-500 hover:text-blue-400 transition">📞</span>
              <a href="tel:0705045918" className="hover:text-blue-400 transition">0705045918</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-blue-500 hover:text-blue-400 transition">💬</span>
              <a href="https://wa.me/94783019629" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition">0783019629 (WhatsApp)</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-blue-500 hover:text-blue-400 transition">📍</span>
              <span className="hover:text-blue-400 transition">Gampola, Sri Lanka</span>
            </li>
          </ul>
        </div>
        {/* Services column */}
        <div>
          <h4 className="text-white font-bold">Services</h4>
          <ul className="mt-3 space-y-2 text-gray-400">
            <li className="flex items-center gap-2 hover:text-blue-300 transition"><span className="text-blue-500">•</span> Web Development</li>
            <li className="flex items-center gap-2 hover:text-blue-300 transition"><span className="text-blue-500">•</span> Mobile App Development</li>
            <li className="flex items-center gap-2 hover:text-blue-300 transition"><span className="text-blue-500">•</span> UI/UX Design</li>
            <li className="flex items-center gap-2 hover:text-blue-300 transition"><span className="text-blue-500">•</span> Desktop Applications</li>
          </ul>
        </div>
        {/* Quick Links column */}
        <div>
          <h4 className="text-white font-bold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-gray-400">
            <li><a href="#hero" className="hover:text-blue-400 transition underline-transparent hover:underline-blue">Home</a></li>
            <li><a href="#about" className="hover:text-blue-400 transition">About Me</a></li>
            <li><a href="#skills" className="hover:text-blue-400 transition">Skills</a></li>
            <li><a href="#projects" className="hover:text-blue-400 transition">Projects</a></li>
            <li><a href="#services" className="hover:text-blue-400 transition">Services</a></li>
            <li><a href="#contact" className="hover:text-blue-400 transition">Contact</a></li>
          </ul>
        </div>
        {/* Contact Information column */}
        <div>
          <h4 className="text-white font-bold">Contact Information</h4>
          <ul className="mt-3 space-y-2 text-gray-400">
            <li className="flex items-center gap-3">
              <span className="text-blue-500">📧</span>
              <a href="mailto:chamathkasudhari37@gmail.com" className="text-blue-500 hover:text-blue-300 transition">chamathkasudhari37@gmail.com</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-blue-500">📞</span>
              <a href="tel:0705045918" className="hover:text-blue-400 transition">0705045918</a>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-blue-500">💬</span>
              <a href="https://wa.me/94783019629" target="_blank" rel="noreferrer" className="hover:text-blue-400 transition">0783019629</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-6 mt-10">
        <div className="max-w-7xl mx-auto px-6 py-4 text-sm text-gray-500 text-center">© {new Date().getFullYear()} Sudhari Dayarathna. All rights reserved.</div>
        <div className="max-w-7xl mx-auto px-6 pb-6 text-xs text-gray-400 text-center">Made with <span className="text-blue-500">💙</span> using Next.js &amp; Tailwind CSS.</div>
      </div>

      {/* scroll-to-top button */}
      <button
        onClick={scrollTop}
        aria-label="Scroll to top"
        className={`fixed right-6 bottom-6 z-50 p-3 rounded-full text-white shadow-lg transform transition ${showTop ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'} bg-blue-600 hover:bg-blue-500`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3.293 9.293a1 1 0 011.414 0L10 14.586l5.293-5.293a1 1 0 011.414 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414z" clipRule="evenodd"/></svg>
      </button>
    </footer>
  )
}
