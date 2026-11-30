import { SKILLS } from '../config'
export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <p className="section-title">01. about</p>
      <h2 className="mb-10 text-3xl font-bold md:text-4xl">A bit about me</h2>
      <div className="grid gap-8 md:grid-cols-5">
        <div className="card p-7 md:col-span-3">
          <p className="leading-8 text-slate-300">
            I'm <b className="text-white">Mustafa Raza</b>, a Full Stack Web Developer who loves turning ideas into
            polished, responsive products. I'm comfortable with React.js, Tailwind CSS, Bootstrap and modern
            JavaScript (ES6+), and I ship backends quickly with Firebase and Supabase, deploying on Vercel and Netlify.
          </p>
          <p className="mt-4 leading-8 text-slate-300">
            Right now I'm studying the <b className="text-lime">MERN stack</b> and
            <b className="text-lime"> React Native app development</b> at Saylani IT Training (SIT) to build complete
            web and mobile products end to end.
          </p>
        </div>
        <div className="card p-7 md:col-span-2">
          <h3 className="mb-4 font-mono text-sm text-lime">skills.map()</h3>
          <div className="flex flex-wrap gap-2">
            {SKILLS.map(s => (
              <span key={s} className="rounded-lg border border-line bg-ink px-3 py-1.5 text-sm text-slate-300">{s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
