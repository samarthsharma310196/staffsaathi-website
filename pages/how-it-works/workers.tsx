import React from 'react'
import Navbar from '../../components/Navbar'

export default function HowItWorksWorkers() {
  return (
    <div className="min-h-screen text-slate-100">
      <Navbar />
      <main>
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-extrabold text-slate-100 leading-tight">How It Works</h1>
              <p className="mt-4 text-lg text-slate-300">Get certified, claim shifts, and get paid daily</p>
            </div>

            <div className="space-y-6">
              {/* Step 1 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">1</div>
                <div className="bg-slate-900/40 rounded-2xl border border-white/10 p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">Get certified free (2hr video)</h3>
                  <p className="text-slate-300">Hygiene | Speed packing | F&B safety → QR badge</p>
                  <div className="mt-4 text-sm text-slate-400">Quick training and instant certification badge</div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">2</div>
                <div className="bg-slate-900/40 rounded-2xl border border-white/10 p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">Claim nearby shifts instantly</h3>
                  <p className="text-slate-300">1 waiter Rs500, 2km away, claim now</p>
                  <div className="mt-4 text-sm text-slate-400">Browse and apply for shifts in your area instantly</div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative pl-8">
                <div className="absolute left-0 top-0 w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold text-sm">3</div>
                <div className="bg-slate-900/40 rounded-2xl border border-white/10 p-6 hover:shadow-lg transition">
                  <h3 className="text-xl font-semibold text-slate-100 mb-2">Work → Daily EWA payout</h3>
                  <p className="text-slate-300">Rs200-500 advance, 2% fee</p>
                  <div className="mt-4 text-sm text-slate-400">Earn and get paid same day with flexible advances</div>
                </div>
              </div>
            </div>

            <div className="mt-20 p-8 bg-gradient-to-r from-violet-500/10 to-indigo-500/10 rounded-2xl border border-white/10 text-center">
              <h3 className="text-2xl font-bold text-slate-100 mb-3">Ready to start earning?</h3>
              <p className="text-slate-300 mb-6">Get certified and start claiming shifts in your neighbourhood</p>
              <a href="/pricing" className="btn-primary">
                Explore Opportunities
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
