import { motion } from 'framer-motion'

const principles = [
  {
    icon: '🔒',
    title: 'Privacy-First by Default',
    description:
      'Client-side tools process text and files locally in your browser whenever possible—no hidden server logging.'
  },
  {
    icon: '🚀',
    title: 'Consistent Daily Shipping',
    description:
      'Every RigelSpur release follows a strict checklist: real problem, mobile tested, open GitHub code, and live URL.'
  },
  {
    icon: '📱',
    title: 'Fast & Responsive UX',
    description:
      'Built lean without heavy framework clutter so pages load quickly on both desktop workflows and mobile connections.'
  },
  {
    icon: '🤝',
    title: 'Built for Real Solutions',
    description:
      'Want a white-label version, custom workflow integration, or business site? Every utility can be tailored for your team.'
  }
]

const WhyChooseMe = () => {
  return (
    <section id="why" className="py-20 px-4 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            How RigelSpur Builds
          </h2>
          <p className="text-gray-400 text-lg">
            Engineering standards across every daily tool and client build
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {principles.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass rounded-xl p-6 hover:border-indigo-500/40 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl" aria-hidden="true">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2 text-white">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default WhyChooseMe
