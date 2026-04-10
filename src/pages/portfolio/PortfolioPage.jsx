import { motion } from 'framer-motion'
import BackButton from '../../components/BackButton'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function PortfolioPage() {
  const works = [
    { title: 'Brand Identity', category: 'Branding', color: 'from-emerald-400 to-cyan-400' },
    { title: 'Mobile App', category: 'UI/UX', color: 'from-cyan-400 to-blue-500' },
    { title: 'Web Platform', category: 'Development', color: 'from-blue-400 to-indigo-500' },
    { title: 'Marketing Site', category: 'Design', color: 'from-indigo-400 to-purple-500' },
    { title: 'Dashboard', category: 'UI/UX', color: 'from-purple-400 to-pink-500' },
    { title: 'E-commerce', category: 'Full Stack', color: 'from-pink-400 to-rose-500' },
  ]

  return (
    <div className="min-h-screen bg-[#fafaf9] text-[#1a1a1a]">
      <BackButton />

      {/* Hero */}
      <section className="min-h-screen flex items-center px-6 md:px-16">
        <div className="max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.6 }}
              className="text-sm uppercase tracking-widest text-emerald-600 mb-4 font-medium"
            >
              Creative Developer
            </motion.p>
            <motion.h1
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6"
            >
              Design.
              <br />
              Develop.
              <br />
              <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
                Deliver.
              </span>
            </motion.h1>
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-gray-500 max-w-md leading-relaxed mb-8"
            >
              I create thoughtful digital experiences that combine
              beautiful design with clean, performant code.
            </motion.p>
            <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.3 }} className="flex gap-4">
              <button className="px-6 py-3 bg-[#1a1a1a] text-white rounded-full font-medium hover:bg-[#333] transition-colors">
                View Work
              </button>
              <button className="px-6 py-3 rounded-full font-medium border-2 border-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white transition-colors">
                Contact
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden md:block"
          >
            <div className="aspect-square rounded-3xl bg-gradient-to-br from-emerald-100 via-cyan-50 to-blue-100 p-8 flex items-center justify-center">
              <div className="w-full h-full rounded-2xl bg-white/60 backdrop-blur-sm shadow-xl flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">&#9672;</div>
                  <p className="text-gray-400 text-sm">Creative Studio</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Works */}
      <section className="py-32 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-16"
          >
            Selected Work
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {works.map((work, i) => (
              <motion.div
                key={work.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group cursor-pointer"
              >
                <div className={`aspect-[4/3] rounded-2xl bg-gradient-to-br ${work.color} mb-4 overflow-hidden relative`}>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                      View Project &rarr;
                    </span>
                  </div>
                </div>
                <h3 className="font-semibold text-lg">{work.title}</h3>
                <p className="text-gray-500 text-sm">{work.category}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-32 px-6 md:px-16 bg-[#1a1a1a] text-white">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6"
          >
            Let's work together
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gray-400 text-lg mb-10"
          >
            Have a project in mind? Let's create something amazing.
          </motion.p>
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-8 py-4 bg-emerald-500 hover:bg-emerald-600 rounded-full font-semibold text-lg transition-colors"
          >
            Get in Touch
          </motion.button>
        </div>
      </section>
    </div>
  )
}
