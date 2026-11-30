import { useEffect, useState } from 'react'
import { collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { FaEnvelope, FaPhone, FaWhatsapp } from 'react-icons/fa'

export default function Inbox() {
  const [msgs, setMsgs] = useState([])
  useEffect(() => {
    const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'))
    return onSnapshot(q, s => setMsgs(s.docs.map(d => ({ id: d.id, ...d.data() }))), console.error)
  }, [])

  const digits = p => (p || '').replace(/\D/g, '')

  return (
    <div className="space-y-4">
      {msgs.length === 0 && <p className="text-slate-500">No messages yet.</p>}
      {msgs.map(m => (
        <div key={m.id} className={`card p-5 ${!m.read ? 'border-lime/50' : ''}`}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-white">{m.name} {!m.read && <span className="ml-2 rounded bg-lime px-2 py-0.5 text-xs text-ink">NEW</span>}</p>
              <p className="text-sm text-slate-400">{m.email}{m.phone && ` • ${m.phone}`}</p>
            </div>
            <p className="text-xs text-slate-500">{m.createdAt?.toDate?.().toLocaleString()}</p>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-slate-300">{m.message}</p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <a className="btn btn-ghost !px-3 !py-2" href={`mailto:${m.email}?subject=Re: Your message on my portfolio`}><FaEnvelope /> Email</a>
            {m.phone && <a className="btn btn-ghost !px-3 !py-2" href={`tel:${m.phone}`}><FaPhone /> Call</a>}
            {m.phone && <a className="btn btn-ghost !px-3 !py-2" target="_blank" rel="noreferrer" href={`https://wa.me/${digits(m.phone)}`}><FaWhatsapp /> WhatsApp</a>}
            {!m.read && <button className="text-lime" onClick={() => updateDoc(doc(db, 'messages', m.id), { read: true })}>Mark read</button>}
            <button className="text-red-400" onClick={() => confirm('Delete message?') && deleteDoc(doc(db, 'messages', m.id))}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  )
}
