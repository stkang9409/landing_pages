import { motion } from 'framer-motion'
import BackButton from '../../components/BackButton'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function SaasPage() {
  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white overflow-hidden">
      <BackButton />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        {/* Background effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-[128px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[128px]" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div {...fadeUp} transition={{ duration: 0.7 }}>
            <span className="inline-block px-4 py-1.5 rounded-full text-sm bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 mb-8">
              Launching Soon
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold leading-tight mb-8"
          >
            The future of
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              team productivity
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12"
          >
            Streamline your workflow with AI-powered analytics, real-time collaboration,
            and intelligent automation. Built for modern teams.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="px-8 py-4 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-semibold transition-colors text-lg">
              Start Free Trial
            </button>
            <button className="px-8 py-4 bg-white/5 hover:bg-white/10 rounded-xl font-semibold transition-colors border border-white/10 text-lg">
              Watch Demo
            </button>
          </motion.div>

          {/* Dashboard preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-20 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm p-2 shadow-2xl"
          >
            <div className="rounded-xl bg-[#12122a] p-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                {['Revenue', 'Users', 'Growth'].map((label, i) => (
                  <div key={label} className="bg-white/5 rounded-lg p-4">
                    <div className="text-sm text-gray-500 mb-1">{label}</div>
                    <div className="text-2xl font-bold">
                      {['$48.2K', '12,847', '+34%'][i]}
                    </div>
                    <div className="mt-3 h-16 flex items-end gap-1">
                      {Array.from({ length: 8 }, (_, j) => (
                        <div
                          key={j}
                          className="flex-1 rounded-sm bg-indigo-500/40"
                          style={{ height: `${30 + Math.random() * 70}%` }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-center mb-16"
          >
            Everything you need
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '&#9881;', title: 'AI Analytics', desc: 'Get actionable insights powered by machine learning algorithms.' },
              { icon: '&#9889;', title: 'Real-time Sync', desc: 'Collaborate with your team in real-time, anywhere in the world.' },
              { icon: '&#9733;', title: 'Smart Automation', desc: 'Automate repetitive tasks and focus on what matters most.' },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-indigo-500/30 transition-colors"
              >
                <div
                  className="text-4xl mb-4"
                  dangerouslySetInnerHTML={{ __html: feature.icon }}
                />
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 rounded-3xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-white/10"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to get started?</h2>
            <p className="text-gray-400 mb-8">Join 10,000+ teams already using our platform.</p>
            <button className="px-8 py-4 bg-indigo-500 hover:bg-indigo-600 rounded-xl font-semibold transition-colors text-lg">
              Start Free Trial
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
