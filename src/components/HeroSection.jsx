import { motion } from 'framer-motion'
import TypewriterText from './TypewriterText'

const FLOATING_HEARTS = Array.from({ length: 15 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  size: Math.random() * 24 + 16,
  delay: Math.random() * 5,
  duration: Math.random() * 4 + 4,
  emoji: ['❤️', '💕', '💖', '💗', '💝'][Math.floor(Math.random() * 5)],
}))

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-20"
      style={{
        background: 'radial-gradient(ellipse at 30% 50%, rgba(255,77,141,0.15) 0%, transparent 60%), radial-gradient(ellipse at 70% 50%, rgba(139,92,246,0.15) 0%, transparent 60%)',
      }}
    >
      {/* Floating hearts background */}
      {FLOATING_HEARTS.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute pointer-events-none select-none"
          style={{
            left: `${heart.x}%`,
            bottom: -60,
            fontSize: heart.size,
          }}
          animate={{
            y: [0, -window.innerHeight - 100],
            x: [0, Math.sin(heart.id) * 50],
            opacity: [0, 0.7, 0.7, 0],
            rotate: [0, heart.id % 2 === 0 ? 15 : -15],
          }}
          transition={{
            duration: heart.duration,
            delay: heart.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        >
          {heart.emoji}
        </motion.div>
      ))}

      {/* Animated gradient orbs */}
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FF4D8D, transparent)', top: '10%', left: '5%' }}
        animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8B5CF6, transparent)', bottom: '10%', right: '5%' }}
        animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass-pink rounded-full px-6 py-2 mb-8"
        >
          <span className="text-pink-400 text-sm font-medium tracking-widest uppercase">
            ✨ A special day deserves a special celebration ✨
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          <span className="text-white">Happy </span>
          <span className="text-gradient">Birthday</span>
          <br />
          <span
            className="text-gradient-pink"
            style={{ fontStyle: 'italic' }}
          >
            My Love ❤️
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/70 text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed"
          style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '24px' }}
        >
          "Today is all about the most beautiful person in my life — you fill my world with joy, laughter, and endless love."
        </motion.p>

        {/* Typewriter */}
        <TypewriterText />

        {/* Decorative hearts row */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex justify-center gap-6 mt-16 text-3xl"
        >
          {['💖', '✨', '🌹', '✨', '💖'].map((e, i) => (
            <motion.span
              key={i}
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2 + i * 0.3,
                delay: i * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="text-white/40 text-sm tracking-widest uppercase">Scroll to explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent scroll-indicator" />
        </motion.div>
      </div>
    </section>
  )
}
