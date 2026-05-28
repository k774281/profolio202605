'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function NavBar() {
  const [open, setOpen] = useState(false)

  const links = [
    { label: '作品集', href: '#portfolio' },
    { label: '關於我', href: '#about' },
    { label: '聯絡方式', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-on-surface/10 transition-all duration-500">
      <div className="flex justify-between items-center px-margin-desktop py-6">
        <div className="flex items-center">
          <Image src="/icon.png" alt="Raina Portfolio" width={40} height={40} className="object-contain" />
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex gap-gutter items-center">
          <a href="#portfolio" className="font-label-caps text-label-caps text-primary border-b border-primary py-1 uppercase tracking-widest">
            作品集
          </a>
          <a href="#about" className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors duration-300 py-1 uppercase tracking-widest">
            關於我
          </a>
          <a href="#contact" className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors duration-300 py-1 uppercase tracking-widest">
            聯絡方式
          </a>
        </div>

        {/* Hamburger button */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5 cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-on-surface transition-all duration-300 ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${open ? 'max-h-60' : 'max-h-0'}`}>
        <div className="flex flex-col px-margin-desktop pb-6 gap-6 border-t border-on-surface/10">
          {links.map(({ label, href }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="font-label-caps text-label-caps text-secondary hover:text-primary transition-colors duration-300 uppercase tracking-widest pt-4"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
