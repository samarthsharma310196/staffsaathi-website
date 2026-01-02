import React from 'react'
import Navbar from '../../components/Navbar'

export default function HowItWorksBusinesses() {
  return (
    <div className="min-h-screen text-slate-100">
      <Navbar />
      <main>
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-extrabold text-slate-100 leading-tight">How It Works</h1>
              <p className="mt-4 text-lg text-slate-300">Quickly post shifts and get verified workers on demand</p>
            </div>

            <div className="space-y-6">
              {/* Step 1 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center text-white font-bold text-sm">1</div>
                <div className="bg-slate-900/40 rounded-2xl border border-white/10 p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">Post shift details (2 min)</h3>
                  <p className="text-slate-300">1 cook dinner rush, Rs500, 6-10PM</p>
                  <div className="mt-4 text-sm text-slate-400">Quickly create shifts with role, pay, and time</div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center text-white font-bold text-sm">2</div>
                <div className="bg-slate-900/40 rounded-2xl border border-white/10 p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">Trained workers claim instantly</h3>
                  <p className="text-slate-300">Hygiene certified, 10km radius, 4.8+ rated</p>
                  <div className="mt-4 text-sm text-slate-400">Pre-screened and verified talent applies immediately</div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-violet-500 flex items-center justify-center text-white font-bold text-sm">3</div>
                <div className="bg-slate-900/40 rounded-2xl border border-white/10 p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">QR scan on arrival → Auto-pay</h3>
                  <p className="text-slate-300">EWA daily payouts, 30-day stay guarantee</p>
                  <div className="mt-4 text-sm text-slate-400">Seamless check-in and guaranteed commitment</div>
                </div>
              </div>
            </div>

            <div className="mt-20 p-8 bg-gradient-to-r from-violet-500/10 to-indigo-500/10 rounded-2xl border border-white/10 text-center">
              <h3 className="text-2xl font-bold text-slate-100 mb-3">Ready to get started?</h3>
              <p className="text-slate-300 mb-6">Post your first shift and see verified workers apply within minutes</p>
              <a href="/pricing" className="btn-primary">
                Explore Plans
              </a>
            </div>
          </div>
        </section>

        <footer className="bg-white/5 border-t border-white/10 mt-16">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-slate-400">
            <div>© {new Date().getFullYear()} StaffSaathi</div>
            <div>Made for Indian SMBs • Privacy • Terms</div>
          </div>
        </footer>
      </main>
    </div>
  )
}
