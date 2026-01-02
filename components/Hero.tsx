import React from 'react'
import { motion } from 'framer-motion'

const Hero: React.FC = () => {
  return (
    <motion.section className="relative overflow-hidden" initial="hidden" animate="visible">
      <div className="max-w-5xl mx-auto px-6 py-20 text-center flex flex-col items-center justify-center min-h-screen">
          <motion.h1 className="text-5xl md:text-6xl font-extrabold text-slate-100 leading-tight" variants={{hidden:{opacity:0,y:-24},visible:{opacity:1,y:0}}} transition={{duration:0.7}}>
            Pre-trained workforce, delivered with enterprise polish
          </motion.h1>
          <motion.p className="mt-6 text-xl text-slate-300 max-w-2xl" variants={{hidden:{opacity:0,y:-12},visible:{opacity:1,y:0}}} transition={{duration:0.7,delay:0.12}}>
            StaffSaathi provides verified, pre-trained blue- and grey-collar teams for Indian SMBs—fast onboarding, transparent pricing, and operational reliability.
          </motion.p>
          {/* <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 slide-in-down" style={{animationDelay: '0.3s'}}>
            <a href="#contact" className="btn-primary shadow-xl text-white">Get Staff</a>
            <a href="#how" className="inline-flex items-center px-6 py-3 rounded-lg border border-white/20 text-white hover:bg-white/10 transition">How it works</a>
          </div> */}
        {/* <div className="mt-12 flex items-center justify-center gap-8 text-sm text-slate-500 slide-in-down" style={{animationDelay: '0.4s'}}>
          <div>Trusted across retail • logistics • F&B</div>
        </div> */}
      </div>

      <motion.svg className="absolute right-0 top-0 -translate-y-1/4 opacity-30" width="480" height="480" viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg" initial={{opacity:0, y:-20}} animate={{opacity:0.28, y:0}} transition={{duration:1.6, repeat:Infinity, repeatType:'reverse', ease:'easeInOut'}}>
        <circle cx="240" cy="240" r="200" fill="#0EA5E9" />
      </motion.svg>
    </motion.section>
  )
}

export default Hero
