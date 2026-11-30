import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

export default function Projects() {
  const [items, setItems] = useState([])
  useEffect(() => {
    getDocs(query(collection(db, 'projects'), orderBy('createdAt', 'desc')))
      .then(s => setItems(s.docs.map(d => ({ id: d.id, ...d.data() }))))
      .catch(console.error)
  }, [])

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <p className="section-title">03. projects</p>
      <h2 className="mb-10 text-3xl font-bold md:text-4xl">Things I've built</h2>
      {items.length === 0 && <p className="text-slate-500">Projects will appear here soon.</p>}
      <div className="grid gap-6 md:grid-cols-2">
        {items.map(p => (
          <article key={p.id} className="card overflow-hidden transition hover:-translate-y-1 hover:border-lime/60">
            {p.image && <img src={p.image} alt={p.title} loading="lazy" className="h-56 w-full object-cover" />}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-white">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {(p.tech || '').split(',').map(t => t.trim()).filter(Boolean).map(t => (
                  <span key={t} className="rounded-md bg-violet/15 px-2.5 py-1 font-mono text-xs text-violet">{t}</span>
                ))}
              </div>
              <div className="mt-5 flex gap-5 text-sm">
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-lime"><FaExternalLinkAlt size={12} /> Live</a>}
                {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-slate-300 hover:text-lime"><FaGithub /> Code</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
