import { motion } from 'framer-motion'
import Navbar from './Navbar'
import PageCard from './PageCard'
import Footer from './Footer'
import { landingPages } from '../data/pages'

export default function Gallery() {
  return (
    <div className="min-h-screen bg-surface text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-primary-light bg-clip-text text-transparent leading-tight">
              Landing Page
              <br />
              Gallery
            </h1>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              다양한 스타일의 랜딩 페이지 컬렉션을 탐색하세요.
              <br />
              각 페이지는 독립적으로 디자인된 풀 스크린 레이아웃입니다.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center gap-12 mt-12"
          >
            <div>
              <div className="text-3xl font-bold text-white">{landingPages.length}</div>
              <div className="text-sm text-gray-500 mt-1">Templates</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">100%</div>
              <div className="text-sm text-gray-500 mt-1">Responsive</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">Free</div>
              <div className="text-sm text-gray-500 mt-1">Open Source</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {landingPages.map((page, index) => (
              <PageCard key={page.id} page={page} index={index} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
