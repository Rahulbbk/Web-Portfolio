import { motion } from 'framer-motion'

const services = [
  {
    title: 'Custom Web Tools & Micro-SaaS',
    price: 'Custom Quote',
    description:
      'Need a bespoke calculator, PDF/text parser, internal dashboard, or Python + FastAPI automation tool for your team?',
    icon: '⚡',
    features: ['Fast Vanilla JS / React / Python', 'Zero Bloat & Responsive UI', 'Clean Documented Code']
  },
  {
    title: 'Business Websites',
    price: 'From ₹6,000 / $99',
    description:
      'Modern, mobile-first websites engineered for speed, clear calls-to-action, and search visibility.',
    icon: '🌐',
    features: ['SEO & Schema Ready', 'Desktop + Mobile Tested', 'Fast Static / Edge Hosting']
  },
  {
    title: 'Ongoing Support & Improvements',
    price: 'From ₹500/mo',
    description:
      'Continuous updates, performance monitoring, and feature additions so your site keeps working smoothly.',
    icon: '🛠️',
    features: ['Content & Tool Updates', 'Uptime & Bug Fixes', 'Direct Developer Support']
  }
]

const Services = () => {
  return (
    <section id="services" className="py-20 px-4 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Custom Services
          </h2>
          <p className="text-gray-400 text-lg">
            Practical software and websites tailored for startups and businesses
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-8 hover:border-indigo-500/40 transition-all duration-300"
            >
              <div className="text-4xl mb-4" aria-hidden="true">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-2 text-white">{service.title}</h3>
              <p className="text-2xl font-bold text-indigo-400 mb-4">{service.price}</p>
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">{service.description}</p>
              <ul className="space-y-2 text-sm">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-gray-300">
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
