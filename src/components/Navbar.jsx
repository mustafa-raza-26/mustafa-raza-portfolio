import { SITE } from '../config'
const links = ['about', 'certifications', 'projects', 'contact']
export default function Navbar() {
  return (
    <header className="fixed top-0 inset-x-0 z-40 border-b border-line/60 bg-ink/70 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a href="#home" className="font-mono font-semibold text-lime">&lt;{SITE.name.split(' ')[0]} /&gt;</a>
        <ul className="hidden gap-7 text-sm md:flex">
          {links.map(l => (
            <li key={l}><a href={`#${l}`} className="capitalize text-slate-400 hover:text-lime">{l}</a></li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-ghost !py-2 text-sm">Hire me</a>
      </nav>
    </header>
  )
}
