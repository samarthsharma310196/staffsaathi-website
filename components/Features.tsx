import React from 'react'

type Feature = {
  title: string
  desc: string
}

const Features: React.FC = () => {
  const items: Feature[] = [
    {title: 'Pre-trained Teams', desc: 'Skill-mapped and ready-to-deploy on day one.'},
    {title: 'Verified & Reliable', desc: 'Background-checked workers with attendance tracking.'},
    {title: 'Flexible Engagements', desc: 'Hourly, daily or long-term staffing to fit budgets.'},
  ]
  return (
    <section id="features" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-slate-100 slide-in-down" style={{animationDelay: '0.1s'}}>What we provide</h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((it, idx)=> (
            <div key={it.title} className="card scale-in" style={{animationDelay: `${0.2 + idx * 0.1}s`}}>
              <h3 className="font-semibold text-lg text-slate-100">{it.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{it.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Features
