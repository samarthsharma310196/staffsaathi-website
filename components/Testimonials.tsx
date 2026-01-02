import React from 'react'
import { motion } from 'framer-motion'

type Testimonial = {
  quote: string
  name: string
  role?: string
  company?: string
  variant: 'worker' | 'business'
}

const allTestimonials: Testimonial[] = [
  {quote: 'StaffSaathi helped me find flexible shifts nearby with on-time pay. Life-changing for my family.', name: 'Anjali', role: 'Cleaner', variant: 'worker'},
  {quote: 'We scaled our weekend delivery ops fast thanks to StaffSaathi — fast onboarding and quality people.', name: 'Priya Sharma', company: 'QuickBite', variant: 'business'},
  {quote: 'I was trained and placed within a week. The team kept checking in — very supportive.', name: 'Rohit', role: 'Delivery Associate', variant: 'worker'},
  {quote: 'Reliable factory floor staff with attendance tracking removed a big operational headache.', name: 'Ajay Kumar', company: 'MetalWorks', variant: 'business'},
  {quote: 'Steady work and respectful supervisors — finally a job I can count on.', name: 'Meena', role: 'Event Staff', variant: 'worker'},
  {quote: 'For peak events, their teams performed professionally and flexibly.', name: 'Kavita Rao', company: 'EventCraft', variant: 'business'},
]

const workers = allTestimonials.filter(t => t.variant === 'worker')
const businesses = allTestimonials.filter(t => t.variant === 'business')

const TestCard: React.FC<{t: Testimonial, idx: number}> = ({t, idx}) => {
  const workerAvatar = `https://i.pravatar.cc/80?u=${encodeURIComponent(t.name)}&img=${(idx % 70) + 1}`
  const businessAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=edf2ff&color=1e293b&size=80&rounded=false`
  const avatar = t.variant === 'worker' ? workerAvatar : businessAvatar

  return (
    <div className="shrink-0 w-full sm:w-96 bg-white/5 rounded-2xl shadow-lg p-6 hover:shadow-2xl transition">
      <div className="flex items-start gap-4">
        <img src={avatar} alt={t.name} className={`object-cover shadow-sm ${t.variant === 'worker' ? 'w-12 h-12 rounded-full' : 'w-14 h-14 rounded-md'}`} />
        <div className="flex-1">
          <div className="text-slate-100 text-sm">"{t.quote}"</div>
          <div className="mt-4 text-sm text-slate-300">
            — <span className="font-semibold text-slate-100">{t.name}</span>
            {t.role ? <span className="ml-2">· {t.role}</span> : null}
            {t.company ? <div className="text-xs text-slate-300 mt-1">{t.company}</div> : null}
          </div>
        </div>
      </div>
    </div>
  )
}

const Testimonials: React.FC = () => {
  // Duplicate for infinite scroll
  const dupWorkers = [...workers, ...workers]
  const dupBusinesses = [...businesses, ...businesses]

  return (
    <section id="testimonials" className="py-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-slate-100">Stories from our community</h2>
        <p className="text-slate-300 mt-2">Real experiences from workers and businesses using StaffSaathi</p>

        {/* Workers carousel - left to right */}
        <div className="mt-8 overflow-hidden">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">From our workers</h3>
          <motion.div className="flex gap-6 carousel-track" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}>
            {dupWorkers.map((t, i) => (
              <TestCard key={i} t={t} idx={i} />
            ))}
          </motion.div>
        </div>

        {/* Businesses carousel - right to left */}
        <div className="mt-8 overflow-hidden">
          <h3 className="text-sm font-semibold text-slate-300 mb-4">From our business partners</h3>
          <motion.div className="flex gap-6 carousel-track scroll-right" animate={{ x: ['0%', '50%'] }} transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}>
            {dupBusinesses.map((t, i) => (
              <TestCard key={i} t={t} idx={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
