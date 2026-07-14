import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const REASONS = [
  { id: 1, emoji: '😊', title: 'Your Smile', description: 'That smile of yours that lights up an entire room and my whole world instantly.', color: 'from-pink-500/20 to-rose-500/20', border: 'rgba(255,77,141,0.3)' },
  { id: 2, emoji: '🤲', title: 'Your Kindness', description: 'The gentle way you care for everyone around you, without expecting anything in return.', color: 'from-purple-500/20 to-violet-500/20', border: 'rgba(139,92,246,0.3)' },
  { id: 3, emoji: '💪', title: 'Your Strength', description: 'The incredible courage you show when facing challenges — you inspire me every day.', color: 'from-blue-500/20 to-cyan-500/20', border: 'rgba(59,130,246,0.3)' },
  { id: 4, emoji: '😂', title: 'Your Laugh', description: 'The most beautiful sound in the universe — your laughter makes everything feel right.', color: 'from-amber-500/20 to-yellow-500/20', border: 'rgba(245,158,11,0.3)' },
  { id: 5, emoji: '💖', title: 'Your Heart', description: 'So full of love, compassion, and warmth — you make everyone feel special and seen.', color: 'from-rose-500/20 to-pink-600/20', border: 'rgba(244,63,94,0.3)' },
  { id: 6, emoji: '🌟', title: 'Your Passion', description: 'The fire in your eyes when you talk about things you love — it\'s utterly captivating.', color: 'from-indigo-500/20 to-purple-600/20', border: 'rgba(99,102,241,0.3)' },
  { id: 7, emoji: '🧠', title: 'Your Mind', description: 'Your brilliant thoughts, creative ideas, and the way you see beauty in everything.', color: 'from-teal-500/20 to-cyan-500/20', border: 'rgba(20,184,166,0.3)' },
  { id: 8, emoji: '🦋', title: 'Your Spirit', description: 'Free, beautiful, and uniquely you — never change a single thing about yourself.', color: 'from-violet-500/20 to-fuchsia-500/20', border: 'rgba(139,92,246,0.3)' },
  { id: 9, emoji: '🌙', title: 'Your Dreams', description: 'The way you dream big and believe in possibilities — I\'ll always be by your side.', color: 'from-slate-500/20 to-blue-700/20', border: 'rgba(100,116,139,0.3)' },
  { id: 10, emoji: '✨', title: 'Everything About You', description: 'Every flaw, every perfection, every little thing — I love you completely and absolutely.', color: 'from-pink-500/20 to-purple-500/20', border: 'rgba(255,77,141,0.4)' },
]

function ReasonCard({ reason, index }) {
  const [ref, inView] = useInView({ threshold: 0.2, triggerOnce: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: (index % 5) * 0.1, type: 'spring' }}
      className="group relative"
    >
      <motion.div
        className={`h-full bg-gradient-to-br ${reason.color} rounded-2xl p-6 relative overflow-hidden cursor-default`}
        style={{ border: `1px solid ${reason.border}` }}
        whileHover={{ y: -8, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300 }}
      >
        {/* Glow on hover */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at center, ${reason.border.replace('0.3', '0.1')}, transparent 70%)` }}
        />

        {/* Shimmer */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700 pointer-events-none" />

        {/* Emoji */}
        <motion.div
          className="text-5xl mb-4"
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, delay: index * 0.3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {reason.emoji}
        </motion.div>

        {/* Content */}
        <h3
          className="text-xl font-bold text-white mb-2"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          {reason.title}
        </h3>
        <p
          className="text-white/65 text-sm leading-relaxed"
          style={{ fontFamily: 'var(--font-cormorant)', fontSize: '15px', fontStyle: 'italic' }}
        >
          {reason.description}
        </p>

        {/* Number badge */}
        <div
          className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white/50"
          style={{ background: 'rgba(255,255,255,0.08)' }}
        >
          {index + 1}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function ReasonsILoveYou() {
  return (
    <section id="reasons" className="relative py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass-pink rounded-full px-6 py-2 mb-6"
          >
            <span className="text-pink-400 text-sm font-medium tracking-widest uppercase">💕 My Heart Speaks</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Reasons I <span className="text-gradient">Love You</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '20px' }}
          >
            The list is infinite, but here are just a few of the million reasons why
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {REASONS.map((reason, index) => (
            <ReasonCard key={reason.id} reason={reason} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
