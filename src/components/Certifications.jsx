import { useEffect, useState } from 'react'
import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'
import { FaExternalLinkAlt } from 'react-icons/fa'

export default function Certifications() {
  const [items, setItems] = useState([])
  useEffect(() => {
    getDocs(query(collection(db, 'certifications'), orderBy('createdAt', 'desc')))
      .then(s => setItems(s.docs.map(d => ({ id: d.id, ...d.data() }))))
      .catch(console.error)
  }, [])

  return (
    <section id="certifications" className="mx-auto max-w-6xl px-5 py-24">
      <p className="section-title">02. certifications</p>
      <h2 className="mb-10 text-3xl font-bold md:text-4xl">Learning & credentials</h2>
      {items.length === 0 && <p className="text-slate-500">Certifications will appear here soon.</p>}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map(c => (
          <article key={c.id} className="card overflow-hidden transition hover:-translate-y-1 hover:border-lime/60">
            {c.image && <img src={c.image} alt={c.title} loading="lazy" className="h-44 w-full object-cover" />}
            <div className="p-5">
              <h3 className="font-semibold text-white">{c.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{c.issuer}{c.date && ` • ${c.date}`}</p>
              {c.description && <p className="mt-3 text-sm text-slate-400">{c.description}</p>}
              {c.credentialUrl && (
                <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-lime">
                  View credential <FaExternalLinkAlt size={11} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
