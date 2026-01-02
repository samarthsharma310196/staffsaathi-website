import React from 'react'

const industries = [
  'Hospitality',
  'Quick Commerce',
  'Retail',
  'Logistics',
  'Factory',
  'Events'
]

const IndustryCard: React.FC<{name: string, idx: number}> = ({name, idx}) => {
  const colors = [
    'from-pink-400 to-rose-400',
    'from-amber-400 to-orange-400',
    'from-sky-400 to-blue-500',
    'from-lime-400 to-emerald-400',
    'from-violet-400 to-indigo-500',
    'from-fuchsia-400 to-pink-500'
  ]
  const gradient = colors[idx % colors.length]

  return (
    <div className="group flip-card slide-in-left" style={{animationDelay: `${idx * 0.1}s`}}>
      <div className="flip-card-inner relative">
        {/* front face */}
        <div className={`flip-card-front relative overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} text-white shadow-2xl transition-transform transform group-hover:scale-105`}>
          <div className="p-6 min-h-[140px] flex flex-col items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl font-semibold shadow">{name.split(' ')[0][0]}</div>
              <h3 className="text-lg font-semibold">{name}</h3>
            </div>

            <div className="mt-4 w-full">
              <div className="text-sm opacity-90">Trusted staffing solutions</div>
              <div className="mt-3 text-xs opacity-80">Tap or hover to view metrics</div>
            </div>
          </div>
        </div>

        {/* back face */}
        <div className="flip-card-back rounded-3xl bg-white/95 text-slate-900 shadow-2xl p-6">
          <div className="min-h-[140px] flex items-center justify-center">
            <div className="w-full">
              <div className="flex items-center justify-between text-sm">
                <div>
                  <div className="text-xs text-slate-500">Avg Shift</div>
                  <div className="font-semibold">8 hrs</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Openings</div>
                  <div className="font-semibold">120</div>
                </div>
                <div>
                  <div className="text-xs text-slate-500">Fill Rate</div>
                  <div className="font-semibold">92%</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const Industries: React.FC = () => {
  return (
    <section id="industries" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-2xl font-semibold text-slate-100">Industries we operate in</h2>
        <p className="text-slate-300 mt-2">Tailored staffing solutions across diverse sectors</p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <IndustryCard key={ind} name={ind} idx={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Industries
