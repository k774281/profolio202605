'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { TextPlugin } from 'gsap/TextPlugin'

gsap.registerPlugin(useGSAP, TextPlugin)

const HERO_IMG = '/atisamani.jpg'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      tl.to('#text-aesthetic', {
          duration: 1.4,
          text: { value: 'AESTHETIC', delimiter: '' },
          ease: 'none',
          delay: 0.3,
        })
        .from(['.hero-left', '.hero-right'], { opacity: 0, y: 20, duration: 0.7, stagger: 0.1 }, '-=0.8')
        .from('.hero-center-block', { opacity: 0, y: 30, duration: 0.9, ease: 'expo.out' }, '-=0.6')
        .from('.hero-scroll', { opacity: 0, y: 10, duration: 0.5 }, '-=0.2')
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      id="hero"
      className="min-h-screen flex flex-col pt-32 pb-10 text-black overflow-hidden bg-hero-bg"
    >
      {/* Massive centered title */}
      <div className="w-full text-center overflow-hidden">
        <h1 className="font-impact text-massive-title uppercase select-none">
          <span id="text-aesthetic" className="block min-h-[1em]" />
        </h1>
      </div>

      {/* Middle: three columns */}
      <div className="flex-grow flex flex-col md:flex-row items-center justify-between px-6 md:px-20 mt-10 md:mt-20">

        {/* Left */}
        <div className="hidden md:block w-1/4 hero-left">
          <h2 className="font-impact text-secondary-title uppercase text-left leading-none">
            DESIGNER
          </h2>
          <p className="font-impact text-secondary-title uppercase text-center leading-none">X</p>
          <h2 className="font-impact text-secondary-title uppercase text-left leading-none">
            AI ENGINEER
          </h2>
        </div>

        {/* Center: image */}
        <div className="w-full md:w-2/5 flex flex-col hero-center-block">
          <div className="flex justify-between items-end mb-2 pb-1 border-b border-black text-meta-label">
            <span>BRANDING / E-COMMERCE</span>
            <span>2026</span>
          </div>
          <div className="aspect-[4/3] overflow-hidden shadow-2xl relative">
            <Image
              src={HERO_IMG}
              alt="Portfolio hero"
              fill
              priority
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        {/* Right */}
        <div className="hidden md:block w-1/4 text-right hero-right">
          <h2 className="font-impact text-secondary-title uppercase leading-none text-gray-400">
            探索時尚與<br />數位工藝
          </h2>
        </div>

        {/* Mobile fallback */}
        <div className="md:hidden flex gap-4 mt-8 font-impact text-4xl uppercase">
          <span>DESIGNER</span>
        </div>
      </div>

      {/* Scroll Down */}
      <div className="mt-auto pt-10 text-center hero-scroll">
        <a
          href="#portfolio"
          className="text-meta-label uppercase flex flex-col items-center mx-auto group hover:opacity-50 transition-opacity"
        >
          SCROLL DOWN
          <div className="w-px h-8 bg-black mt-2 group-hover:h-12 transition-all duration-300" />
        </a>
      </div>
    </section>
  )
}
