import NavBar from '@/components/NavBar'
import Hero from '@/sections/Hero'
import Portfolio from '@/sections/Portfolio'
import About from '@/sections/About'
import Contact from '@/sections/Contact'
import Footer from '@/sections/Footer'

export default function Home() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
