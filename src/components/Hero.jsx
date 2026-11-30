import { useEffect, useState } from 'react'
import { SITE, SOCIALS } from '../config'

const roles = ['Full Stack Web Developer', 'React.js Developer', 'MERN Stack Learner', 'React Native Learner']

export default function Hero() {
  const [i, setI] = useState(0)
  const [text, setText] = useState('')
  useEffect(() => {
    const full = roles[i]
    if (text.length < full.length) {
      const t = setTimeout(() => setText(full.slice(0, text.length + 1)), 70)
      return () => clearTimeout(t)
    }
    const t = setTimeout(() => { setText(''); setI((i + 1) % roles.length) }, 1600)
    return () => clearTimeout(t)
  }, [text, i])

  return (
    <section id="home" className="relative mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-5 pt-28 pb-16 md:grid-cols-2">
      <div className="pointer-events-none absolute -top-10 left-0 h-72 w-72 rounded-full bg-violet/20 blur-[110px]" />
      <div className="fade-up relative">
        <p className="section-title">// hello world, I'm</p>
        <h1 className="text-5xl font-bold leading-tight md:text-7xl">
          Mustafa <span className="text-lime">Raza</span>
        </h1>
        <p className="mt-4 h-8 font-mono text-lg text-slate-300">
          {text}<span className="cursor text-lime">▌</span>
        </p>
        <p className="mt-5 max-w-lg text-slate-400">
          I build fast, clean and scalable web apps with React, Tailwind, Firebase and Supabase —
          and I'm levelling up with the MERN stack and React Native.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-primary">View my work</a>
          <a href="#contact" className="btn btn-ghost">Contact me</a>
        </div>
        <div className="mt-8 flex gap-3">
          {SOCIALS.map(({ name, url, icon: Icon }) => (
            <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}
               className="grid h-11 w-11 place-items-center rounded-xl border border-line text-xl text-slate-400 transition hover:-translate-y-1 hover:border-lime hover:text-lime">
              <Icon />
            </a>
          ))}
        </div>
      </div>

      <div className="fade-up relative [animation-delay:.2s]">
        <div className="card overflow-hidden shadow-2xl shadow-violet/10">
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-400" /><span className="h-3 w-3 rounded-full bg-yellow-400" /><span className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-3 font-mono text-xs text-slate-500">developer.js</span>
          </div>
          <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 text-slate-300">
{`const developer = {
  name: "${SITE.name}",
  role: "${SITE.role}",
  stack: ["React", "Tailwind", "Firebase",
          "Supabase", "JavaScript ES6+"],
  learning: ["MERN", "React Native"],
  training: "Saylani IT Training (SIT)",
  openToWork: true,
};`}
          </pre>
        </div>
      </div>
    </section>
  )
}
