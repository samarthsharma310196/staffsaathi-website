import React from 'react'
import Navbar from '../components/Navbar'

export default function PricingPage() {
  return (
    <div className="min-h-screen text-slate-100">
      <Navbar />
      <main>
        <section className="py-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-5xl font-extrabold text-slate-100 leading-tight">Simple, Transparent Pricing</h1>
              <p className="mt-4 text-lg text-slate-300">Choose the plan that works best for you</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {/* Free Trial Card */}
              <div className="relative bg-white/5 rounded-3xl border border-white/10 p-8 shadow-xl hover:shadow-2xl transition">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-100">Free Trial</h2>
                    <p className="text-slate-300 mt-2">Get started risk-free</p>
                  </div>
                  <div className="text-5xl font-bold text-violet-400">₹0</div>
                </div>

                <div className="border-t border-white/10 pt-6 mt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-violet-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-slate-200">3 shifts free</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-violet-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-slate-200">Basic matching</span>
                  </div>
                </div>

                <button className="w-full mt-8 px-6 py-3 rounded-lg border border-white/20 text-slate-100 font-semibold hover:bg-white/10 transition">
                  Get Started
                </button>
              </div>

              {/* Pro Plan Card */}
              <div className="relative bg-gradient-to-br from-violet-500/20 to-indigo-500/20 rounded-3xl border border-violet-400/30 p-8 shadow-2xl hover:shadow-3xl transition">
                <div className="absolute -top-4 left-8 inline-block bg-gradient-to-r from-violet-500 to-indigo-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </div>

                <div className="flex items-start justify-between mb-6 mt-4">
                  <div>
                    <h2 className="text-3xl font-bold text-slate-100">Pro Plan</h2>
                    <p className="text-slate-300 mt-2">For growing businesses</p>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold text-violet-300">₹999</div>
                    <div className="text-xs text-slate-400">/month</div>
                  </div>
                </div>

                <div className="border-t border-white/10 pt-6 mt-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-violet-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-slate-200">Unlimited singles + crews</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-violet-500/20 flex items-center justify-center">
                      <svg className="w-4 h-4 text-violet-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span className="text-slate-200">Priority claims</span>
                  </div>
                </div>

                <button className="btn-primary w-full mt-8">
                  Get Started
                </button>
              </div>
            </div>

            <div className="mt-16 text-center">
              <p className="text-slate-400">All plans include access to our mobile app and 24/7 support</p>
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
