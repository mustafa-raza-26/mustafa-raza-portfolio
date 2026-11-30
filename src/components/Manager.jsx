import { useEffect, useState } from 'react'
import { addDoc, collection, deleteDoc, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore'
import { db } from '../firebase'
import { uploadImage } from '../cloudinary'

// Generic add / edit / delete manager used for both Projects and Certifications
export default function Manager({ col, label, fields }) {
  const empty = Object.fromEntries(fields.map(f => [f.key, '']))
  const [items, setItems] = useState([])
  const [form, setForm] = useState(empty)
  const [editId, setEditId] = useState(null)
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState('')

  const load = async () => {
    const s = await getDocs(query(collection(db, col), orderBy('createdAt', 'desc')))
    setItems(s.docs.map(d => ({ id: d.id, ...d.data() })))
  }
  useEffect(() => { load().catch(console.error) }, [col])

  const onImage = async e => {
    const file = e.target.files?.[0]
    if (!file) return
    setBusy(true); setMsg('Uploading image…')
    try {
      const url = await uploadImage(file)
      setForm(f => ({ ...f, image: url })); setMsg('Image uploaded ✔')
    } catch { setMsg('Image upload failed – check Cloudinary settings.') }
    setBusy(false)
  }

  const submit = async e => {
    e.preventDefault()
    setBusy(true)
    try {
      if (editId) await updateDoc(doc(db, col, editId), { ...form, updatedAt: serverTimestamp() })
      else await addDoc(collection(db, col), { ...form, createdAt: serverTimestamp() })
      setForm(empty); setEditId(null); setMsg(editId ? 'Updated ✔' : 'Added ✔')
      await load()
    } catch (err) { console.error(err); setMsg('Save failed – check Firestore rules / login.') }
    setBusy(false)
  }

  const edit = item => {
    setEditId(item.id)
    setForm(Object.fromEntries(fields.map(f => [f.key, item[f.key] || ''])))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const remove = async id => {
    if (!confirm(`Delete this ${label}?`)) return
    await deleteDoc(doc(db, col, id)); load()
  }

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <form onSubmit={submit} className="card space-y-4 p-6 lg:col-span-2">
        <h3 className="font-semibold text-white">{editId ? `Edit ${label}` : `Add ${label}`}</h3>
        {fields.map(f => (
          <div key={f.key}>
            <label className="mb-1 block text-xs text-slate-400">{f.label}</label>
            {f.type === 'image' ? (
              <>
                <input type="file" accept="image/*" onChange={onImage} className="input" />
                {form.image && <img src={form.image} alt="preview" className="mt-2 h-32 rounded-lg object-cover" />}
              </>
            ) : f.type === 'textarea' ? (
              <textarea rows={4} className="input" required={f.required} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            ) : (
              <input className="input" required={f.required} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            )}
          </div>
        ))}
        <div className="flex gap-3">
          <button disabled={busy} className="btn btn-primary">{editId ? 'Update' : 'Add'}</button>
          {editId && <button type="button" className="btn btn-ghost" onClick={() => { setEditId(null); setForm(empty) }}>Cancel</button>}
        </div>
        {msg && <p className="text-sm text-lime">{msg}</p>}
      </form>

      <div className="space-y-4 lg:col-span-3">
        {items.length === 0 && <p className="text-slate-500">Nothing added yet.</p>}
        {items.map(it => (
          <div key={it.id} className="card flex gap-4 p-4">
            {it.image && <img src={it.image} alt="" className="h-20 w-28 rounded-lg object-cover" />}
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold text-white">{it.title}</p>
              <p className="truncate text-sm text-slate-400">{it.issuer || it.description}</p>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <button onClick={() => edit(it)} className="text-lime">Edit</button>
              <button onClick={() => remove(it.id)} className="text-red-400">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
