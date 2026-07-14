import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 text-center overflow-hidden">
      {/* Gradient line */}
      <div className="section-divider mb-12" />

      {/* Floating hearts */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute text-xl pointer-events-none select-none"
          style={{
            left: `${10 + i * 12}%`,
            bottom: '60%',
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
            rotate: [0, i % 2 === 0 ? 10 : -10, 0],
          }}
          transition={{
            duration: 3 + i * 0.4,
            delay: i * 0.5,
            repeat: Infinity,
          }}
        >
          {['❤️', '💕', '✨', '🌹', '💖'][i % 5]}
        </motion.span>
      ))}

      <div className="relative z-10">
        {/* Logo/Brand */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-6"
        >
          <span className="text-5xl">💝</span>
        </motion.div>

        {/* Main message */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-3xl md:text-4xl font-bold mb-3 text-gradient"
          style={{ fontFamily: 'var(--font-dancing)', fontSize: 'clamp(28px, 5vw, 48px)' }}
        >
          Made with endless love ❤️
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-white/40 text-sm tracking-widest uppercase mb-8"
        >
          For the most special person in the world
        </motion.p>

        {/* Sparkle row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-4 text-2xl mb-8"
        >
          {['💕', '✨', '❤️', '✨', '💕'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ scale: [1, 1.3, 1], y: [0, -5, 0] }}
              transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-white/20 text-xs"
        >
          A premium birthday experience crafted with ❤️ • {new Date().getFullYear()}
        </motion.p>
      </div>

      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse, rgba(255,77,141,0.1), transparent 70%)',
          filter: 'blur(40px)',
        }}
      />
    </footer>
  )
}
