import { FaWhatsapp } from 'react-icons/fa'
import { SITE } from '../config'
export default function WhatsAppButton() {
  const href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi Mustafa Raza, I saw your portfolio and would like to talk.')}`
  return (
    <a href={href} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
       className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-3xl text-white shadow-lg shadow-black/40 transition hover:scale-110">
      <FaWhatsapp />
    </a>
  )
}
