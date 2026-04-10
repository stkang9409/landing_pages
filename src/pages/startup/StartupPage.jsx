import { motion } from 'framer-motion'
import BackButton from '../../components/BackButton'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function StartupPage() {
  return (
    <div className="min-h-screen bg-white text-[#1a1a1a] overflow-hidden">
      <BackButton />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-bl from-orange-100 via-red-50 to-transparent" />

        <div className="relative max-w-5xl mx-auto text-center">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm bg-red-50 text-red-600 font-medium mb-8">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              Now in Public Beta
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-8xl font-extrabold leading-[1.05] mb-8 tracking-tight"
          >
            Ship faster.
            <br />
            <span className="bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 bg-clip-text text-transparent">
              Scale smarter.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-xl text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            The all-in-one platform that helps startups go from idea to IPO.
            Deploy, monitor, and scale with confidence.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold text-lg hover:shadow-lg hover:shadow-red-500/25 transition-shadow">
              Get Started Free
            </button>
            <button className="px-8 py-4 rounded-xl font-bold text-lg border-2 border-gray-200 hover:border-gray-300 transition-colors">
              Book a Demo
            </button>
          </motion.div>

          {/* Logos */}
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-20"
          >
            <p className="text-sm text-gray-400 mb-6">Trusted by innovative teams</p>
            <div className="flex justify-center gap-12 flex-wrap">
              {['Acme', 'Vercel', 'Linear', 'Notion', 'Figma'].map((name) => (
                <span key={name} className="text-gray-300 font-bold text-xl">{name}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-32 px-6 bg-[#fafafa]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Built for speed</h2>
            <p className="text-gray-500 text-lg">Everything you need, nothing you don't.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { title: 'One-Click Deploy', desc: 'Push to production in seconds with zero configuration.', icon: '&#9889;', bg: 'bg-orange-50' },
              { title: 'Auto Scaling', desc: 'Handles traffic spikes automatically. Never go down.', icon: '&#9650;', bg: 'bg-red-50' },
              { title: 'Edge Network', desc: 'Serve content from 200+ locations worldwide.', icon: '&#9673;', bg: 'bg-rose-50' },
              { title: 'Team Collaboration', desc: 'Preview deployments and async reviews built-in.', icon: '&#9734;', bg: 'bg-pink-50' },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 rounded-2xl ${feature.bg} hover:shadow-lg transition-shadow`}
              >
                <div
                  className="text-3xl mb-4"
                  dangerouslySetInnerHTML={{ __html: feature.icon }}
                />
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-16 rounded-3xl bg-gradient-to-br from-orange-500 to-red-600 text-white"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Start building today
            </h2>
            <p className="text-orange-100 text-lg mb-8 max-w-lg mx-auto">
              Join thousands of startups shipping faster with our platform.
              Free to start, scales as you grow.
            </p>
            <button className="px-8 py-4 bg-white text-red-600 rounded-xl font-bold text-lg hover:shadow-xl transition-shadow">
              Get Started &mdash; It's Free
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
