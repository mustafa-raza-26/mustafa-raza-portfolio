import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Certifications from '../components/Certifications'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import WhatsAppButton from '../components/WhatsAppButton'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero /><About /><Certifications /><Projects /><Contact />
      </main>
      <footer className="border-t border-line py-8 text-center font-mono text-sm text-slate-500">
        © {new Date().getFullYear()} Mustafa Raza — built with React, Tailwind & Firebase
      </footer>
      <WhatsAppButton />
    </>
  )
}
