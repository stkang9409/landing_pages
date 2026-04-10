import { motion } from 'framer-motion'
import BackButton from '../../components/BackButton'

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
}

export default function CreativePage() {
  const services = [
    { num: '01', title: 'Brand Strategy', desc: 'Crafting unique brand identities that resonate.' },
    { num: '02', title: 'Digital Design', desc: 'Pixel-perfect interfaces for web and mobile.' },
    { num: '03', title: 'Motion Design', desc: 'Bringing ideas to life through animation.' },
    { num: '04', title: 'Development', desc: 'Building scalable, performant web experiences.' },
  ]

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white overflow-hidden">
      <BackButton />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center px-6 md:px-16">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-64 h-64 rounded-full bg-violet-500 blur-[120px]" />
          <div className="absolute bottom-20 right-20 w-64 h-64 rounded-full bg-fuchsia-500 blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-amber-400 blur-[150px]" />
        </div>

        <div className="relative max-w-7xl mx-auto w-full">
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6 }}
            className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-8"
          >
            Creative Agency
          </motion.p>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-6xl md:text-[10rem] font-black leading-[0.9] mb-8 tracking-tighter"
          >
            WE
            <br />
            CREATE
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-400 bg-clip-text text-transparent">.</span>
          </motion.h1>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
              We are a collective of designers, developers and storytellers
              pushing the boundaries of digital experiences.
            </p>
            <button className="px-8 py-4 rounded-full border border-white/30 hover:bg-white hover:text-black transition-all font-medium text-lg shrink-0">
              Start a Project &rarr;
            </button>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <section className="py-8 border-y border-white/10 overflow-hidden">
        <div className="flex animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {Array.from({ length: 2 }, (_, r) => (
            <div key={r} className="flex gap-8 mx-4">
              {['Branding', 'UI/UX', 'Motion', 'Development', 'Strategy', 'Creative'].map((item) => (
                <span key={`${r}-${item}`} className="text-3xl md:text-5xl font-bold text-white/10">
                  {item} &mdash;
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-32 px-6 md:px-16">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-gray-500 mb-16"
          >
            What we do
          </motion.h2>

          <div className="space-y-0">
            {services.map((service, i) => (
              <motion.div
                key={service.num}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-center gap-8 py-8 border-b border-white/10 hover:border-white/30 transition-colors cursor-pointer"
              >
                <span className="text-sm text-gray-600 font-mono">{service.num}</span>
                <h3 className="text-2xl md:text-4xl font-bold flex-1 group-hover:text-fuchsia-400 transition-colors">
                  {service.title}
                </h3>
                <p className="hidden md:block text-gray-500 max-w-xs">{service.desc}</p>
                <span className="text-gray-600 group-hover:text-white transition-colors text-2xl">
                  &rarr;
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-16">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-8xl font-black leading-[0.95] mb-10"
          >
            Let's make
            <br />
            something
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-400 bg-clip-text text-transparent">
              extraordinary
            </span>
          </motion.h2>
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="px-10 py-5 bg-white text-black rounded-full font-bold text-lg hover:scale-105 transition-transform"
          >
            hello@creative.studio
          </motion.button>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}
