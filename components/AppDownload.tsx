import React from 'react'

const AppDownload: React.FC = () => {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 to-indigo-600 p-12 md:p-16">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 opacity-20">
            <svg width="400" height="400" viewBox="0 0 400 400" fill="none">
              <circle cx="200" cy="200" r="150" fill="#ffffff" />
            </svg>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-extrabold text-white slide-in-down" style={{animationDelay: '0.1s'}}>
                Staffing in Your Pocket
              </h2>
              <p className="mt-4 text-lg text-white/90 slide-in-down" style={{animationDelay: '0.2s'}}>
                Download StaffSaathi app – Post shifts or hire long-term, track workers, instant payments. All from your mobile device.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-4 slide-in-down" style={{animationDelay: '0.3s'}}>
                {/* iOS Download */}
                <a href="#" className="flex items-center gap-3 px-6 py-4 bg-white/95 text-slate-900 rounded-xl font-semibold hover:bg-white transition shadow-lg">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.05 13.5C17.05 12.76 17.15 12.06 17.35 11.4L12.05 8.8C11.85 8.93 11.58 9 11.3 9C9.7 9 8.4 7.7 8.4 6.1C8.4 4.5 9.7 3.2 11.3 3.2C12.9 3.2 14.2 4.5 14.2 6.1C14.2 6.17 14.2 6.23 14.19 6.3L19.45 8.88C19.66 8.77 19.9 8.72 20.14 8.72C21.47 8.72 22.54 9.79 22.54 11.12C22.54 12.45 21.47 13.52 20.14 13.52C18.81 13.52 17.75 12.45 17.75 11.12C17.75 11.06 17.75 11 17.74 10.94L12.45 13.56C12.66 14.18 12.78 14.85 12.78 15.54C12.78 17.38 11.5 18.92 9.8 19.23L6.45 23.5H0L4.6 17.1C2.46 15.75 1.06 13.31 1.06 10.52C1.06 6.47 4.33 3.2 8.38 3.2C12.43 3.2 15.7 6.47 15.7 10.52C15.7 11.73 15.46 12.88 15.01 13.93L20.3 11.32C20.39 11.34 20.49 11.35 20.59 11.35C21.22 11.35 21.81 11.07 22.2 10.56L22.54 11.12C22.54 12.45 21.47 13.52 20.14 13.52C18.81 13.52 17.74 12.45 17.74 11.12L17.05 13.5Z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-75">Download on</div>
                    <div className="text-sm font-bold">App Store</div>
                  </div>
                </a>

                {/* Android Download */}
                <a href="#" className="flex items-center gap-3 px-6 py-4 bg-white/95 text-slate-900 rounded-xl font-semibold hover:bg-white transition shadow-lg">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M3 13.5h8v8H3z M13 3h8v8h-8z M3 3h8v8H3z M13 13h8v8h-8z" />
                  </svg>
                  <div className="text-left">
                    <div className="text-xs opacity-75">Get it on</div>
                    <div className="text-sm font-bold">Google Play</div>
                  </div>
                </a>
              </div>

              <p className="mt-8 text-sm text-white/80 slide-in-down" style={{animationDelay: '0.4s'}}>
                ✓ Real-time shift notifications • ✓ Instant payments • ✓ Worker profiles & ratings
              </p>
            </div>

            {/* Mobile Phone Illustration */}
            <div className="relative hidden md:flex items-center justify-center slide-in-right" style={{animationDelay: '0.3s'}}>
              <svg width="280" height="560" viewBox="0 0 280 560" fill="none" className="drop-shadow-2xl">
                {/* Phone body */}
                <rect x="20" y="20" width="240" height="520" rx="40" fill="#1f2937" stroke="#ffffff" strokeWidth="2" />
                
                {/* Screen */}
                <rect x="30" y="60" width="220" height="440" rx="20" fill="#0f172a" />
                
                {/* Notch */}
                <rect x="110" y="65" width="60" height="25" rx="12" fill="#1f2937" />
                
                {/* Status icons - top right */}
                <text x="230" y="88" fontSize="12" fill="#ffffff" textAnchor="end">📶</text>
                <text x="220" y="88" fontSize="12" fill="#ffffff" textAnchor="end">🔋</text>
                
                {/* App content - header */}
                <rect x="40" y="100" width="200" height="30" fill="rgba(139, 92, 246, 0.2)" rx="8" />
                <text x="140" y="122" fontSize="14" fill="#ffffff" textAnchor="middle" fontWeight="bold">StaffSaathi</text>
                
                {/* Content cards */}
                <rect x="40" y="145" width="200" height="70" fill="rgba(99, 102, 241, 0.3)" rx="12" />
                <rect x="50" y="155" width="15" height="15" fill="#a78bfa" rx="3" />
                <text x="70" y="165" fontSize="12" fill="#ffffff" fontWeight="bold">Available Shifts</text>
                <text x="70" y="180" fontSize="10" fill="#e5e7eb">12 shifts nearby</text>
                <circle cx="160" cy="180" r="8" fill="#10b981" />
                <text x="170" y="185" fontSize="11" fill="#10b981">Active</text>
                
                {/* Second card */}
                <rect x="40" y="230" width="200" height="70" fill="rgba(168, 85, 247, 0.3)" rx="12" />
                <rect x="50" y="240" width="15" height="15" fill="#c084fc" rx="3" />
                <text x="70" y="250" fontSize="12" fill="#ffffff" fontWeight="bold">Earnings Today</text>
                <text x="70" y="265" fontSize="10" fill="#e5e7eb">₹2,450</text>
                <text x="160" y="265" fontSize="13" fill="#fbbf24" fontWeight="bold">+15%</text>
                
                {/* Third card */}
                <rect x="40" y="315" width="200" height="70" fill="rgba(59, 130, 246, 0.3)" rx="12" />
                <rect x="50" y="325" width="15" height="15" fill="#60a5fa" rx="3" />
                <text x="70" y="335" fontSize="12" fill="#ffffff" fontWeight="bold">My Workers</text>
                <text x="70" y="350" fontSize="10" fill="#e5e7eb">23 verified workers</text>
                <circle cx="160" cy="340" r="4" fill="#60a5fa" />
                <circle cx="168" cy="335" r="4" fill="#60a5fa" />
                <circle cx="176" cy="340" r="4" fill="#60a5fa" />
                
                {/* Bottom nav */}
                <rect x="30" y="430" width="220" height="50" fill="rgba(31, 41, 55, 0.8)" rx="12" />
                <text x="60" y="465" fontSize="20" textAnchor="middle">🏠</text>
                <text x="140" y="465" fontSize="20" textAnchor="middle">📋</text>
                <text x="220" y="465" fontSize="20" textAnchor="middle">👤</text>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AppDownload
