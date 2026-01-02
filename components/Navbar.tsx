import React, {useState} from 'react'
import ContactModal from './ContactModal'

const Navbar: React.FC = () => {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 navbar-glass">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 hover:opacity-80 transition">
          <img src="/logo.svg" alt="StaffSaathi" className="h-9 w-9" />
          <span className="font-extrabold text-lg tracking-tight">StaffSaathi</span>
        </a>
        <nav className="hidden md:flex items-center gap-2 text-sm">
          {/* For Businesses Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 px-4 py-2 rounded-lg hover:bg-white/10 transition">
              For Businesses
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 8l-7 7-7-7" />
              </svg>
            </button>
            <div className="absolute left-0 mt-2 w-48 bg-slate-900 border border-white/10 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-10">
              <a href="/how-it-works/businesses" className="block px-4 py-2 hover:bg-white/10 transition">How it Works</a>
              <a href="/pricing" className="block px-4 py-2 hover:bg-white/10 transition">Pricing & Plans</a>
              <a href="#" className="block px-4 py-2 hover:bg-white/10 transition">FAQs</a>
              <a href="#" className="block px-4 py-2 hover:bg-white/10 transition">Success Stories</a>
            </div>
          </div>

          {/* For Workers Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 px-4 py-2 rounded-lg hover:bg-white/10 transition">
              For Workers
              <svg className="w-4 h-4 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 8l-7 7-7-7" />
              </svg>
            </button>
            <div className="absolute left-0 mt-2 w-48 bg-slate-900 border border-white/10 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2 z-10">
              <a href="/how-it-works/workers" className="block px-4 py-2 hover:bg-white/10 transition">How it Works</a>
              <a href="#" className="block px-4 py-2 hover:bg-white/10 transition">How to Claim Shifts</a>
              <a href="#" className="block px-4 py-2 hover:bg-white/10 transition">FAQs</a>
              <a href="#" className="block px-4 py-2 hover:bg-white/10 transition">Payment Methods</a>
            </div>
          </div>

          <a href="/pricing" className="flex items-center px-4 py-2 rounded-lg hover:bg-white/10 transition">Pricing</a>
          <button onClick={()=>setOpen(true)} className="btn-primary">Contact Us</button>
        </nav>
      </div>
      <ContactModal open={open} onClose={()=>setOpen(false)} />
    </header>
  )
}

export default Navbar
