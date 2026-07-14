import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import ReactConfetti from 'react-confetti'

const HEARTS = ['❤️', '💕', '💖', '💗', '💝', '🌹', '✨', '💫']

function FloatingHeart({ x, delay, duration, emoji }) {
  return (
    <motion.div
      className="fixed pointer-events-none text-2xl z-20"
      style={{ left: `${x}%`, bottom: -50 }}
      animate={{ y: [0, -window.innerHeight - 100], opacity: [0, 1, 1, 0] }}
      transition={{ duration, delay, ease: 'easeOut' }}
    >
      {emoji}
    </motion.div>
  )
}

export default function LandingScreen({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [floatingHearts, setFloatingHearts] = useState([])
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 })
  const [giftShake, setGiftShake] = useState(false)

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight })
  }, [])

  const handleOpen = () => {
    if (isOpening) return
    setIsOpening(true)
    setShowConfetti(true)

    // Launch floating hearts
    const hearts = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      delay: Math.random() * 2,
      duration: Math.random() * 3 + 2,
      emoji: HEARTS[Math.floor(Math.random() * HEARTS.length)],
    }))
    setFloatingHearts(hearts)

    setTimeout(() => {
      onOpen()
    }, 2800)
  }

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at center, #1a0a2e 0%, #0F172A 50%, #000 100%)',
      }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
    >
      {showConfetti && (
        <ReactConfetti
          width={windowSize.width}
          height={windowSize.height}
          colors={['#FF4D8D', '#8B5CF6', '#F59E0B', '#fb7185', '#FFD700', '#fff']}
          numberOfPieces={300}
          recycle={false}
          gravity={0.2}
        />
      )}

      {floatingHearts.map((h) => (
        <FloatingHeart key={h.id} {...h} />
      ))}

      {/* Background particles */}
      {Array.from({ length: 30 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: Math.random() * 6 + 2,
            height: Math.random() * 6 + 2,
            background: i % 2 === 0 ? 'rgba(255,77,141,0.6)' : 'rgba(139,92,246,0.6)',
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.3, 0.8, 0.3],
          }}
          transition={{
            duration: Math.random() * 4 + 2,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="text-center z-10 px-6">
        {/* Sparkle decoration */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8 flex justify-center gap-4 text-2xl"
        >
          {['✨', '💕', '✨'].map((e, i) => (
            <motion.span
              key={i}
              animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
            >
              {e}
            </motion.span>
          ))}
        </motion.div>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-white/60 text-lg mb-4 font-light tracking-widest uppercase"
          style={{ fontFamily: 'var(--font-inter)' }}
        >
          Something special awaits you
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-4xl md:text-6xl font-bold mb-3 text-shine"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Someone has a
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="text-4xl md:text-6xl font-bold mb-10 text-gradient"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          surprise for you ❤️
        </motion.h1>

        {/* Gift Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 1.1, type: 'spring', stiffness: 200 }}
          className="mb-12 flex justify-center"
        >
          <motion.button
            onClick={handleOpen}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={isOpening
              ? { rotate: [0, -5, 5, -5, 5, 0], scale: [1, 1.2, 0.9, 1.1, 1] }
              : { y: [0, -10, 0] }
            }
            transition={isOpening
              ? { duration: 0.5 }
              : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative focus:outline-none"
            aria-label="Open your birthday gift"
          >
            <div className="text-9xl md:text-[160px] filter drop-shadow-2xl select-none">
              {isOpening ? '🎉' : '🎁'}
            </div>
            {/* Glow ring */}
            <motion.div
              className="absolute inset-0 rounded-full"
              animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{
                background: 'radial-gradient(circle, rgba(255,77,141,0.3) 0%, transparent 70%)',
              }}
            />
          </motion.button>
        </motion.div>

        {/* Open button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
        >
          {!isOpening ? (
            <motion.button
              id="open-gift-btn"
              onClick={handleOpen}
              className="btn-primary text-lg px-12 py-4 glow-pink"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              animate={{ boxShadow: ['0 0 20px rgba(255,77,141,0.4)', '0 0 60px rgba(255,77,141,0.8)', '0 0 20px rgba(255,77,141,0.4)'] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              🎁 Open Your Gift
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white text-xl font-medium"
              style={{ fontFamily: 'var(--font-dancing)', fontSize: '28px' }}
            >
              ✨ A magical journey begins... ✨
            </motion.div>
          )}
        </motion.div>

        {/* Balloon decoration */}
        <div className="fixed bottom-0 left-0 right-0 flex justify-around pointer-events-none">
          {['🎈', '🎀', '🎈', '🎀', '🎈'].map((b, i) => (
            <motion.div
              key={i}
              className="text-4xl md:text-5xl"
              animate={{ y: [0, -20, 0], rotate: [0, i % 2 === 0 ? 10 : -10, 0] }}
              transition={{
                duration: 3 + i * 0.4,
                delay: i * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {b}
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}
