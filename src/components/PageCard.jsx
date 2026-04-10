import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function PageCard({ page, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={page.path} className="group block no-underline">
        <div className="relative overflow-hidden rounded-2xl bg-surface-light border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-1">
          {/* Preview gradient area */}
          <div className={`h-48 bg-gradient-to-br ${page.gradient} relative overflow-hidden`}>
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-white/30" />
                <div className="w-3 h-3 rounded-full bg-white/30" />
                <div className="w-3 h-3 rounded-full bg-white/30" />
              </div>
              <div className="mt-3 space-y-2">
                <div className="h-2 bg-white/25 rounded w-3/4" />
                <div className="h-2 bg-white/20 rounded w-1/2" />
                <div className="h-2 bg-white/15 rounded w-2/3" />
              </div>
            </div>
          </div>

          {/* Card content */}
          <div className="p-5">
            <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-primary-light transition-colors">
              {page.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              {page.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {page.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
