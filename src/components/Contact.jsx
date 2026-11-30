import { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'
import { SITE, SOCIALS } from '../config'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [status, setStatus] = useState('idle')
  const set = k => e => setForm({ ...form, [k]: e.target.value })

  const submit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      await addDoc(collection(db, 'messages'), { ...form, read: false, createdAt: serverTimestamp() })
      setForm({ name: '', email: '', phone: '', message: '' })
      setStatus('sent')
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24">
      <p className="section-title">04. contact</p>
      <h2 className="mb-10 text-3xl font-bold md:text-4xl">Let's work together</h2>
      <div className="grid gap-8 md:grid-cols-5">
        <div className="card p-7 md:col-span-2">
          <p className="text-slate-300">Have a project or an opportunity in mind? Send a message — I read every one.</p>
          <p className="mt-4 text-sm text-slate-400">Email: <a className="text-lime" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          <div className="mt-6 flex flex-wrap gap-3">
            {SOCIALS.map(({ name, url, icon: Icon }) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}
                 className="grid h-11 w-11 place-items-center rounded-xl border border-line text-xl hover:border-lime hover:text-lime"><Icon /></a>
            ))}
          </div>
        </div>
        <form onSubmit={submit} className="card space-y-4 p-7 md:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <input required className="input" placeholder="Your name" value={form.name} onChange={set('name')} maxLength={100} />
            <input required type="email" className="input" placeholder="Your email" value={form.email} onChange={set('email')} />
          </div>
          <input className="input" placeholder="Phone / WhatsApp number (optional)" value={form.phone} onChange={set('phone')} />
          <textarea required rows={5} className="input" placeholder="Tell me about your project..." value={form.message} onChange={set('message')} maxLength={3000} />
          <button disabled={status === 'sending'} className="btn btn-primary">{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          {status === 'sent' && <p className="text-sm text-lime">Thanks! Your message has been sent.</p>}
          {status === 'error' && <p className="text-sm text-red-400">Something went wrong. Please try again or use WhatsApp.</p>}
        </form>
      </div>
    </section>
  )
}
