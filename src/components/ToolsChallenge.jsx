import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { challengeMeta, dailyTools } from '../data/toolsData'
import { siteConfig } from '../config/siteConfig'

const STATUS_STYLES = {
  Completed: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  Deployed: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  'In Progress': 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  Planned: 'bg-gray-700/40 text-gray-300 border-gray-600/40'
}

const FILTERS = ['All', 'Completed', 'Deployed', 'In Progress', 'Planned']

const ToolsChallenge = () => {
  const [statusFilter, setStatusFilter] = useState('All')
  const [query, setQuery] = useState('')

  const counts = useMemo(() => {
    const completed = dailyTools.filter((t) => t.status === 'Completed').length
    const deployed = dailyTools.filter((t) => t.status === 'Deployed').length
    const inProgress = dailyTools.filter((t) => t.status === 'In Progress').length
    return { completed, deployed, inProgress }
  }, [])

  const filteredTools = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return dailyTools.filter((tool) => {
      const matchesStatus = statusFilter === 'All' || tool.status === statusFilter
      if (!matchesStatus) return false
      if (!normalized) return true
      return (
        tool.name.toLowerCase().includes(normalized) ||
        tool.problem.toLowerCase().includes(normalized) ||
        tool.category.toLowerCase().includes(normalized) ||
        String(tool.day).includes(normalized)
      )
    })
  }, [statusFilter, query])

  const progressPercent = Math.min(
    100,
    Math.round(((counts.completed + counts.deployed) / challengeMeta.totalDays) * 100)
  )

  return (
    <section id="tools" className="py-20 px-4 relative border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400 mb-2">
            {siteConfig.brandName} Live Directory
          </p>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {siteConfig.challengeName}
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Every tool solves one real problem, runs cleanly on desktop and mobile, and ships with
            open source code.
          </p>
        </motion.div>

        {/* Challenge Progress Bar & Metrics */}
        <div className="glass rounded-2xl p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
            <div>
              <p className="text-sm text-gray-400">Overall Challenge Progress</p>
              <p className="text-xl font-bold text-white">
                {counts.completed} Completed • {counts.deployed} Deployed • {counts.inProgress} In
                Progress <span className="text-gray-400 font-normal">/ {challengeMeta.totalDays}</span>
              </p>
            </div>
            <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
              {challengeMeta.targetMilestone}
            </span>
          </div>

          <div
            className="w-full h-2.5 rounded-full bg-gray-800 overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="100 Days 100 Tools completion progress"
          >
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 transition-all duration-500"
              style={{ width: `${Math.max(progressPercent, counts.inProgress > 0 ? 2 : 0)}%` }}
            />
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter tools by status">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setStatusFilter(filter)}
                aria-pressed={statusFilter === filter}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                  statusFilter === filter
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-white/5 text-gray-300 border-white/10 hover:border-white/25'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="tool-search" className="sr-only">
              Search tools
            </label>
            <input
              id="tool-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools (e.g. CleanPaste, JSON)..."
              className="w-full rounded-xl bg-gray-900 border border-white/15 px-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-indigo-400"
            />
          </div>
        </div>

        {/* Tool Cards Grid */}
        {filteredTools.length === 0 ? (
          <div className="glass rounded-2xl p-8 text-center text-gray-400">
            No tools match that filter yet. Try switching to <strong>All</strong>.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTools.map((tool) => (
              <article
                key={tool.day}
                className="glass rounded-2xl p-6 flex flex-col justify-between hover:border-indigo-500/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-mono font-bold text-indigo-300 bg-indigo-500/15 px-2.5 py-1 rounded-md">
                      Day {String(tool.day).padStart(2, '0')}
                    </span>
                    <span
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
                        STATUS_STYLES[tool.status] || STATUS_STYLES.Planned
                      }`}
                    >
                      {tool.status}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-1">{tool.name}</h3>
                  <p className="text-xs text-gray-400 mb-3">{tool.category}</p>
                  <p className="text-sm text-gray-300 leading-relaxed mb-4">{tool.problem}</p>

                  {tool.highlight && (
                    <p className="text-xs text-indigo-300/90 mb-4 font-medium">
                      ✦ {tool.highlight}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {tool.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 text-xs rounded-md bg-white/5 text-gray-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 pt-3 border-t border-white/10">
                  {tool.liveUrl ? (
                    <a
                      href={tool.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-center py-2 px-3 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold hover:opacity-95"
                    >
                      Open Live Tool
                    </a>
                  ) : (
                    <span className="flex-1 text-center py-2 px-3 rounded-lg bg-white/5 text-gray-400 text-xs font-medium border border-white/10">
                      {tool.status === 'In Progress' ? 'Live Deploy Next' : 'Scheduled'}
                    </span>
                  )}

                  {tool.sourceUrl && (
                    <a
                      href={tool.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2 px-3 rounded-lg border border-white/15 text-gray-200 hover:bg-white/10 text-xs font-semibold"
                    >
                      Source
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default ToolsChallenge
