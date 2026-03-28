import { motion } from 'framer-motion'

const reasons = [
  {
    icon: "📍",
    title: "Local Developer",
    description: "Based near Lucknow, UP — easy to meet and discuss your project in person"
  },
  {
    icon: "🤖",
    title: "AI-Powered Tools",
    description: "Built with latest AI-powered development tools for faster, better results"
  },
  {
    icon: "📱",
    title: "Mobile-Friendly",
    description: "All websites are mobile-first and load fast on any device"
  },
  {
    icon: "💰",
    title: "Affordable Pricing",
    description: "Transparent pricing with free demo — see the quality before you pay"
  }
]

const WhyChooseMe = () => {
  return (
    <section id="why" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Why Choose Me
          </h2>
          <p className="text-gray-400 text-lg">What makes me different</p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass rounded-xl p-6 hover:border-indigo-500/50 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="text-4xl">{reason.icon}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">{reason.title}</h3>
                  <p className="text-gray-400">{reason.description}</p>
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
