'use client'

import Image from 'next/image'

export default function NavBar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-on-surface/10 flex justify-between items-center px-margin-desktop py-6 transition-all duration-500">
      <div className="flex items-center">
        <Image src="/icon.png" alt="Raina Portfolio" width={40} height={40} className="object-contain" />
      </div>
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
      <div className="md:hidden flex items-center">
        <span className="text-primary text-2xl">☰</span>
      </div>
    </nav>
  )
}
