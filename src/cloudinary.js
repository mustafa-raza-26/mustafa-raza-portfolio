// Unsigned upload – create an "unsigned" upload preset in Cloudinary settings.
export async function uploadImage(file) {
  const cloud = 'ancziuwh'
  const preset = 'certificates'
  const fd = new FormData()
  fd.append('file', file)
  fd.append('upload_preset', preset)
  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body: fd })
  if (!res.ok) throw new Error('Image upload failed')
  const data = await res.json()
  return data.secure_url
}
