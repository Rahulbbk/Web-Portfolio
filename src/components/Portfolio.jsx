import { motion } from 'framer-motion'

const projects = [
  {
    title: 'PeakCut',
    description:
      'Self-hosted AI clipping pipeline for long videos and live streams — bring your own AI key for automated highlight extraction.',
    url: 'https://github.com/Rahulbbk/PeakCut',
    tags: ['AI Video', 'Self-Hosted', 'Automation']
  },
  {
    title: 'JLPT N5 Vocabulary Trainer',
    description:
      'Structured Japanese N5 vocabulary reference with pronunciation guidance and practical example sentences.',
    url: 'https://github.com/Rahulbbk/JLPT-N5-VOCABULARY',
    tags: ['HTML/JS', 'Education', 'Reference']
  },
  {
    title: 'Hiragana Quiz App',
    description:
      'Interactive React quiz application built to help learners master Japanese Hiragana characters through quick repetition.',
    url: 'https://github.com/Rahulbbk/hiragana-quiz',
    tags: ['React', 'Interactive UI', 'Quiz']
  }
]

const Portfolio = () => {
  return (
    <section id="portfolio" className="py-20 px-4 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            Selected GitHub Projects
          </h2>
          <p className="text-gray-400 text-lg">
            Public builds and experiments outside the 100-day challenge
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/40 transition-colors"
            >
              <div>
                <h3 className="text-xl font-bold mb-3 text-white">{project.title}</h3>
                <p className="text-gray-400 text-sm mb-5 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 bg-indigo-600/20 text-indigo-300 rounded-full text-xs border border-indigo-500/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg text-white text-sm font-semibold hover:shadow-lg hover:shadow-indigo-500/40 transition-all"
              >
                View Repository →
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Portfolio
