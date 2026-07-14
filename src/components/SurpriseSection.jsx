import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ReactConfetti from 'react-confetti'

const FLOATING_HEARTS = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 30 + 20,
  delay: Math.random() * 3,
  duration: Math.random() * 5 + 3,
}))

export default function SurpriseSection() {
  const [revealed, setRevealed] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [phase, setPhase] = useState(0) // 0=button, 1=dark, 2=reveal

  const handleReveal = () => {
    if (revealed) return
    setPhase(1)

    setTimeout(() => {
      setPhase(2)
      setRevealed(true)
      setShowConfetti(true)
    }, 800)

    setTimeout(() => {
      setShowConfetti(false)
    }, 8000)
  }

  return (
    <section id="surprise" className="relative py-24 px-6 min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {showConfetti && (
        <ReactConfetti
          width={window.innerWidth}
          height={window.innerHeight}
          colors={['#FF4D8D', '#8B5CF6', '#F59E0B', '#fb7185', '#FFD700', '#fff']}
          numberOfPieces={400}
          recycle={false}
          gravity={0.1}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 200 }}
        />
      )}

      {/* Floating hearts background (only after reveal) */}
      <AnimatePresence>
        {revealed && (
          <>
            {FLOATING_HEARTS.map((heart) => (
              <motion.div
                key={heart.id}
                className="fixed pointer-events-none select-none"
                style={{
                  left: `${heart.x}%`,
                  top: `${heart.y}%`,
                  fontSize: heart.size,
                  opacity: 0,
                }}
                animate={{
                  opacity: [0, 0.8, 0.8, 0],
                  y: [0, -60, -120],
                  scale: [0.5, 1, 0.8],
                  rotate: [0, heart.id % 2 === 0 ? 15 : -15],
                }}
                transition={{
                  duration: heart.duration,
                  delay: heart.delay,
                  repeat: Infinity,
                  ease: 'easeOut',
                }}
              >
                {['❤️', '💕', '💖', '💗', '💝', '🌹', '✨'][heart.id % 7]}
              </motion.div>
            ))}
          </>
        )}
      </AnimatePresence>

      {/* Dark overlay fade */}
      <AnimatePresence>
        {phase === 1 && (
          <motion.div
            className="fixed inset-0 bg-black z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          />
        )}
      </AnimatePresence>

      {!revealed ? (
        <motion.div
          className="text-center z-10"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {/* Section header */}
          <motion.div
            className="inline-flex items-center gap-2 glass-pink rounded-full px-6 py-2 mb-6"
          >
            <span className="text-pink-400 text-sm font-medium tracking-widest uppercase">🎁 Final Surprise</span>
          </motion.div>

          <h2
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            One More <span className="text-gradient">Surprise</span>
          </h2>
          <p
            className="text-white/60 text-lg mb-12 max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '20px' }}
          >
            The best has been saved for last. Are you ready?
          </p>

          <motion.button
            id="final-surprise-btn"
            onClick={handleReveal}
            className="relative btn-primary text-xl px-16 py-5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              boxShadow: [
                '0 0 30px rgba(255,77,141,0.5), 0 0 60px rgba(139,92,246,0.3)',
                '0 0 60px rgba(255,77,141,0.8), 0 0 100px rgba(139,92,246,0.6)',
                '0 0 30px rgba(255,77,141,0.5), 0 0 60px rgba(139,92,246,0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="relative z-10">✨ Click for Final Surprise ✨</span>
          </motion.button>
        </motion.div>
      ) : (
        <AnimatePresence>
          {phase === 2 && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 80, damping: 12, delay: 0.2 }}
              className="text-center z-10 relative"
            >
              {/* Giant glowing heart */}
              <motion.div
                className="heart-beat mb-8 select-none"
                style={{ fontSize: 'clamp(120px, 20vw, 200px)' }}
                animate={{
                  filter: [
                    'drop-shadow(0 0 30px rgba(255,77,141,0.8))',
                    'drop-shadow(0 0 80px rgba(255,77,141,1)) drop-shadow(0 0 120px rgba(139,92,246,0.8))',
                    'drop-shadow(0 0 30px rgba(255,77,141,0.8))',
                  ],
                  scale: [1, 1.1, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                ❤️
              </motion.div>

              {/* Main message */}
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-5xl md:text-8xl font-bold mb-6"
                style={{ fontFamily: 'var(--font-playfair)' }}
              >
                <span className="text-gradient">I Love You</span>
                <br />
                <span className="text-white">Forever</span>
                <span className="text-gradient"> ❤️</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="text-white/70 text-xl md:text-2xl max-w-2xl mx-auto mb-8"
                style={{ fontFamily: 'var(--font-dancing)', fontSize: '28px' }}
              >
                "Not just today, not just this year — but every single moment of every day, for the rest of my life."
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.3, type: 'spring' }}
                className="inline-flex items-center gap-3 glass-pink rounded-full px-8 py-4"
              >
                <span className="text-2xl">💕</span>
                <span
                  className="text-white text-lg font-medium"
                  style={{ fontFamily: 'var(--font-dancing)', fontSize: '24px' }}
                >
                  Yours, always & forever
                </span>
                <span className="text-2xl">💕</span>
              </motion.div>

              {/* Sparkles */}
              {Array.from({ length: 12 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute text-2xl pointer-events-none"
                  style={{
                    left: `${Math.random() * 80 + 10}%`,
                    top: `${Math.random() * 80 + 10}%`,
                  }}
                  animate={{
                    scale: [0, 1.5, 0],
                    opacity: [0, 1, 0],
                    rotate: [0, 180],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.3,
                    repeat: Infinity,
                  }}
                >
                  ✨
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </section>
  )
}
