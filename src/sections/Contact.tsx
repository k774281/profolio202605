'use client'

import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Contact() {
  const containerRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      // Red background scrubs in as section enters viewport
      gsap.fromTo(
        '.contact-bg',
        { opacity: 0 },
        {
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            end: 'top 10%',
            scrub: 1.5,
          },
        }
      )

      // Text elements fade up once background is arriving
      gsap.from('.contact-enter', {
        opacity: 0,
        y: 50,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 55%',
          toggleActions: 'play none none none',
        },
      })
    },
    { scope: containerRef }
  )

  return (
    <section
      ref={containerRef}
      id="contact"
      className="relative overflow-hidden min-h-screen flex items-center justify-center px-margin-mobile md:px-margin-desktop py-24"
    >
      {/* Base layer — light so white text is invisible before red arrives */}
      <div className="absolute inset-0 bg-surface" />

      {/* Red layer — scrubbed in by GSAP */}
      <div className="contact-bg absolute inset-0 bg-primary" />

      {/* Diagonal blinds texture */}
      <div className="blinds-overlay" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl w-full text-center space-y-12">

        <div className="space-y-6">
          <h2 className="font-display-lg text-display-lg text-white tracking-tight contact-enter">
            Let&apos;s work <em className="italic">together.</em>
          </h2>
          <p className="font-body-lg text-body-lg text-white/80 max-w-xl mx-auto contact-enter">
            我們隨時歡迎新的專案合作，無論是品牌設計、數位體驗或創意方向，都歡迎與我聯繫。
          </p>
        </div>

        <div className="space-y-2 contact-enter">
          <p className="font-headline-md text-headline-md text-white tracking-wide">Raina</p>
          <a
            href="mailto:k774281@gmail.com"
            className="font-body-md text-body-md text-white/80 hover:text-white transition-colors underline underline-offset-4 decoration-white/30 block"
          >
            k774281@gmail.com
          </a>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4 contact-enter">
          {[
            { label: 'Instagram', href: 'https://www.instagram.com/yanrup' },
            { label: 'Behance',   href: 'https://www.behance.net/K774281' },
            { label: 'Cake',      href: 'https://www.cake.me/rinapan' },
            { label: 'GitHub',    href: 'https://github.com/k774281?tab=repositories' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/40 hover:bg-white/10 hover:border-white transition-all duration-300 rounded-full px-10 py-3 font-label-caps text-label-caps text-white uppercase tracking-widest inline-flex items-center justify-center min-w-[160px]"
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* Decorative corner circle */}
      <div className="contact-enter absolute bottom-12 right-12 opacity-20 pointer-events-none hidden md:flex items-center justify-center w-32 h-32 border border-white/20 rounded-full">
        <span className="text-white/20 text-5xl leading-none">↗</span>
      </div>
    </section>
  )
}
