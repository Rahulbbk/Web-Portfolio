import { useState } from 'react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'

const Contact = () => {
  const [projectType, setProjectType] = useState('Custom Web Tool / Utility')
  const [notes, setNotes] = useState('')
  const [copied, setCopied] = useState(false)

  const briefText = `Hi ${siteConfig.developerName},\nProject Type: ${projectType}\nDetails: ${notes.trim() || 'Looking to discuss a custom build or business website.'}`

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(briefText)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="contact" className="py-20 px-4 relative border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-3xl p-8 md:p-12"
        >
          <div className="text-center mb-8">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Need a Custom Tool or Website?
            </h2>
            <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
              Want a custom version of any RigelSpur utility, workflow automation, or a fast
              website for your business? Draft a quick project brief below.
            </p>
          </div>

          <div className="grid gap-4 max-w-xl mx-auto mb-8">
            <div>
              <label htmlFor="project-type" className="block text-xs font-semibold text-gray-300 mb-1.5">
                What are you looking to build?
              </label>
              <select
                id="project-type"
                value={projectType}
                onChange={(e) => setProjectType(e.target.value)}
                className="w-full rounded-xl bg-gray-900 border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-indigo-400"
              >
                <option>Custom Web Tool / Utility</option>
                <option>Business Website</option>
                <option>Python / Workflow Automation</option>
                <option>Tool Customization / White-Label</option>
              </select>
            </div>

            <div>
              <label htmlFor="project-notes" className="block text-xs font-semibold text-gray-300 mb-1.5">
                Brief project description
              </label>
              <textarea
                id="project-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe the problem you want solved, timeline, or target features..."
                className="w-full rounded-xl bg-gray-900 border border-white/15 px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 justify-center items-center mb-6">
            <button
              type="button"
              onClick={handleCopyBrief}
              className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full text-white font-semibold text-sm hover:shadow-lg hover:shadow-indigo-500/40 transition-all"
            >
              {copied ? 'Project Brief Copied!' : 'Copy Project Brief'}
            </button>

            {siteConfig.whatsappNumber && (
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(briefText)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors"
              >
                Send via WhatsApp
              </a>
            )}

            {siteConfig.contactEmail && (
              <a
                href={`mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
                  `Project Inquiry: ${projectType}`
                )}&body=${encodeURIComponent(briefText)}`}
                className="px-6 py-3 glass rounded-full text-white font-semibold text-sm hover:border-indigo-400/50 transition-all"
              >
                Email Inquiry
              </a>
            )}

            <a
              href={siteConfig.githubProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 glass rounded-full text-gray-200 font-semibold text-sm hover:border-indigo-400/50 transition-all"
            >
              Connect on GitHub
            </a>
          </div>

          <p className="text-center text-xs text-gray-400">{siteConfig.location}</p>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
