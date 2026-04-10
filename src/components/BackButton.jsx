import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function BackButton() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="fixed top-4 left-4 z-50"
    >
      <Link
        to="/"
        className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-md text-white text-sm no-underline hover:bg-black/70 transition-colors border border-white/10"
      >
        <span>&larr;</span>
        <span>Gallery</span>
      </Link>
    </motion.div>
  )
}
