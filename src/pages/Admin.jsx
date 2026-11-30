import { useEffect, useState } from 'react'
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth'
import { auth } from '../firebase'
import Manager from '../components/Manager'
import Inbox from '../components/Inbox'

const projectFields = [
  { key: 'title', label: 'Project title', required: true },
  { key: 'description', label: 'Description', type: 'textarea', required: true },
  { key: 'tech', label: 'Tech used (comma separated)', placeholder: 'React, Tailwind, Firebase' },
  { key: 'liveUrl', label: 'Live URL' },
  { key: 'repoUrl', label: 'GitHub URL' },
  { key: 'image', label: 'Screenshot', type: 'image' },
]
const certFields = [
  { key: 'title', label: 'Certification title', required: true },
  { key: 'issuer', label: 'Issued by', required: true, placeholder: 'Saylani IT Training' },
  { key: 'date', label: 'Date', placeholder: 'Nov 2026' },
  { key: 'description', label: 'Details', type: 'textarea' },
  { key: 'credentialUrl', label: 'Credential URL' },
  { key: 'image', label: 'Certificate image', type: 'image' },
]

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const submit = async e => {
    e.preventDefault(); setErr('')
    try { await signInWithEmailAndPassword(auth, email, password) }
    catch { setErr('Invalid email or password.') }
  }
  return (
    <div className="grid min-h-screen place-items-center px-5">
      <form onSubmit={submit} className="card w-full max-w-sm space-y-4 p-8">
        <h1 className="font-mono text-lg text-lime">admin.login()</h1>
        <input required type="email" className="input" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
        <input required type="password" className="input" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
        {err && <p className="text-sm text-red-400">{err}</p>}
        <button className="btn btn-primary w-full justify-center">Sign in</button>
      </form>
    </div>
  )
}

export default function Admin() {
  const [user, setUser] = useState(undefined)
  const [tab, setTab] = useState('inbox')
  useEffect(() => onAuthStateChanged(auth, setUser), [])

  if (user === undefined) return <p className="p-10 text-slate-500">Loading…</p>
  if (!user) return <Login />

  const tabs = [['inbox', 'Inbox'], ['projects', 'Projects'], ['certifications', 'Certifications']]
  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-mono text-xl text-lime">&lt;Admin /&gt;</h1>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-slate-500">{user.email}</span>
          <a href="/" className="text-slate-300 hover:text-lime">View site</a>
          <button onClick={() => signOut(auth)} className="text-red-400">Logout</button>
        </div>
      </header>
      <nav className="mb-8 flex gap-2">
        {tabs.map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold ${tab === k ? 'bg-lime text-ink' : 'border border-line text-slate-300'}`}>{l}</button>
        ))}
      </nav>
      {tab === 'inbox' && <Inbox />}
      {tab === 'projects' && <Manager key="p" col="projects" label="project" fields={projectFields} />}
      {tab === 'certifications' && <Manager key="c" col="certifications" label="certification" fields={certFields} />}
    </div>
  )
}
