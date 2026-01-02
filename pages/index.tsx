import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Industries from '../components/Industries'
import Testimonials from '../components/Testimonials'
import Features from '../components/Features'
import AppDownload from '../components/AppDownload'

export default function Home(){
  return (
    <div className="min-h-screen text-slate-100">
      <Navbar />
      <main>
        <section className="section-snap section-dark min-h-screen fade-in">
          <Hero />
        </section>

        <section className="section-snap section-dark py-20 fade-in" style={{animationDelay: '0.4s'}}>
          <Features />
        </section>

        <section className="section-snap section-dark py-20 fade-in" style={{animationDelay: '0.2s'}}>
          <Industries />
        </section>

         <section className="section-snap section-dark py-20 fade-in" style={{animationDelay: '0.2s'}}>
          <Testimonials />
        </section>

        <section className="section-snap section-dark py-20 fade-in" style={{animationDelay: '0.6s'}}>
          <AppDownload />
        </section>

        <section id="contact" className="section-snap section-dark py-16 fade-in" style={{animationDelay: '1s'}}>
          <div className="max-w-3xl mx-auto px-6 text-center">
            <h2 className="text-2xl font-semibold text-white">Ready to hire elite staff quickly?</h2>
            <p className="mt-3 text-white/90">Request a callback and our team will help you pick the right workforce for your business.</p>
            <div className="mt-6">
              <a href="mailto:hello@staffsaathi.com" className="btn-primary">Contact Us</a>
            </div>
          </div>
        </section>

        <footer className="bg-white/5 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between text-sm text-slate-400">
            <div>© {new Date().getFullYear()} StaffSaathi</div>
            <div>Made for Indian SMBs • Privacy • Terms</div>
          </div>
        </footer>
      </main>
    </div>
  )
}
