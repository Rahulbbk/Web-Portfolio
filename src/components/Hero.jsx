import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { challengeMeta } from '../data/toolsData'

const Hero = () => {
  return (
    <section
      id="top"
      className="relative min-h-[86vh] flex items-center justify-center overflow-hidden px-4 py-20"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-gray-950 to-purple-950">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(99,102,241,0.16),transparent_55%)]" />
      </div>

      <motion.div
        className="absolute top-16 left-10 w-72 h-72 bg-indigo-600/25 rounded-full blur-3xl pointer-events-none"
        animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 9, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-16 right-10 w-96 h-96 bg-purple-600/25 rounded-full blur-3xl pointer-events-none"
        animate={{ scale: [1.15, 1, 1.15], opacity: [0.45, 0.25, 0.45] }}
        transition={{ duration: 9, repeat: Infinity }}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-sm font-medium text-indigo-300 mb-6"
        >
          <span>✦ {siteConfig.brandName}</span>
          <span className="text-gray-500">|</span>
          <span>
            {siteConfig.challengeName} • Day {challengeMeta.currentDay}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-white via-indigo-200 to-purple-300 bg-clip-text text-transparent"
        >
          Build Useful Things. Ship Every Day.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="text-lg md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          I’m <span className="text-white font-semibold">{siteConfig.developerName}</span> — an
          independent developer building 100 fast, privacy-first web utilities in 100 days, plus
          custom websites and automation tools for businesses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.24 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#tools"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full text-white font-semibold text-base hover:shadow-xl hover:shadow-indigo-500/40 transition-all glow"
          >
            Explore 100 Days Tools
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 glass rounded-full text-white font-semibold text-base hover:border-indigo-400/50 transition-all"
          >
            Start a Custom Project
          </a>

          <a
            href={siteConfig.githubProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/15 text-gray-300 hover:text-white hover:border-white/30 text-sm font-semibold transition-all"
          >
            GitHub (@Rahulbbk)
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
