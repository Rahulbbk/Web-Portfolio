import { motion } from 'framer-motion'

const services = [
  {
    title: "Business Websites",
    price: "₹6,000 – ₹15,000",
    description: "Complete professional website with modern design, mobile-friendly, and fast loading",
    icon: "🌐",
    features: ["Responsive Design", "SEO Optimized", "Fast Loading"]
  },
  {
    title: "Monthly Maintenance",
    price: "₹500/month",
    description: "Keep your website updated, secure, and running smoothly with regular maintenance",
    icon: "🔧",
    features: ["Updates", "Security", "Support"]
  },
  {
    title: "Free Demo",
    price: "₹0",
    description: "I build a sample site for your business before you pay — see the quality first!",
    icon: "🎁",
    features: ["No Payment", "See Quality", "Risk Free"]
  }
]

const Services = () => {
  return (
    <section id="services" className="py-20 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            What I Offer
          </h2>
          <p className="text-gray-400 text-lg">Affordable solutions for your business</p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass rounded-2xl p-8 hover:border-indigo-500/50 transition-all duration-300"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold mb-2 text-white">{service.title}</h3>
              <p className="text-3xl font-bold text-indigo-400 mb-4">{service.price}</p>
              <p className="text-gray-400 mb-6">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <span className="text-indigo-400">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
