import React, {useState, useEffect} from 'react'
import ModalPortal from './ModalPortal'

const ContactModal: React.FC<{open: boolean, onClose: ()=>void}> = ({open, onClose}) => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [agree, setAgree] = useState(true)

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    if (open) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [open, onClose])

  if (!open) return null

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    // placeholder submit
    console.log({name,email,phone,message,agree})
    onClose()
  }

  const modalContent = (
    <div className="fixed inset-0 z-[9999] bg-black/60 p-4 flex items-center justify-center" onClick={onClose}>
      <div className="w-full max-w-4xl bg-gradient-to-br from-slate-900 via-indigo-900 to-[#0b1220] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 p-10 text-white">
            <button onClick={onClose} className="text-sm opacity-70 mb-4 hover:opacity-100 transition">Close (Esc)</button>
            <h2 className="text-4xl font-extrabold">Let’s Get In Touch.</h2>
            <p className="mt-4 text-slate-200">Or just reach out manually to hello@staffsaathi.com.</p>
          </div>

          <div className="md:w-1/2 p-8 md:p-10 bg-transparent">
            <form onSubmit={submit} className="space-y-4">
              <label className="block text-xs text-slate-200">Full Name</label>
              <input value={name} onChange={e=>setName(e.target.value)} placeholder="Enter your full name..." className="w-full rounded-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-white/50 outline-none" />

              <label className="block text-xs text-slate-200">Email Address</label>
              <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Enter your email address..." className="w-full rounded-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-white/50 outline-none" />

              <label className="block text-xs text-slate-200">Phone Number</label>
              <div className="flex items-center gap-3">
                <select className="bg-white/5 text-white rounded-full px-3 py-2 border border-white/10">
                  <option>🇮🇳 +91</option>
                  <option>🇬🇧 +44</option>
                  <option>🇺🇸 +1</option>
                </select>
                <input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="+91 (000) 000-0000" className="flex-1 rounded-full px-4 py-3 bg-white/5 border border-white/10 text-white placeholder:text-white/50 outline-none" />
              </div>

              <label className="block text-xs text-slate-200">Message</label>
              <textarea value={message} onChange={e=>setMessage(e.target.value)} placeholder="Enter your main text here..." className="w-full rounded-2xl h-36 p-4 bg-white/5 border border-white/10 text-white placeholder:text-white/50 outline-none" />

              <div className="flex items-center gap-3">
                <input id="agree" type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)} className="w-4 h-4 rounded" />
                <label htmlFor="agree" className="text-sm text-slate-200">I hereby agree to our <a className="underline">Privacy Policy</a> terms.</label>
              </div>

              <div className="pt-3">
                <button type="submit" className="w-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 text-white py-3 font-semibold shadow-lg">Submit Form →</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <ModalPortal>
      {modalContent}
    </ModalPortal>
  )
}

export default ContactModal
