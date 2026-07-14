import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ReactConfetti from 'react-confetti'

const NUM_CANDLES = 5

function Candle({ index }) {
  const [blown, setBlown] = useState(false)

  return (
    <div className="relative flex flex-col items-center">
      {/* Flame */}
      <AnimatePresence>
        {!blown && (
          <motion.div
            exit={{ scale: 0, opacity: 0 }}
            className="relative mb-1 cursor-pointer"
            onClick={() => setBlown(true)}
          >
            {/* Outer glow */}
            <motion.div
              className="absolute -inset-2 rounded-full opacity-30 blur-md"
              style={{ background: '#FFB300' }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            {/* Inner flame */}
            <motion.div
              className="candle-flame w-4 h-6 relative"
              animate={{
                scaleX: [1, 0.8, 1.1, 0.9, 1],
                scaleY: [1, 1.2, 0.9, 1.1, 1],
                rotate: [-2, 2, -1, 3, -2],
              }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                background: 'linear-gradient(to top, #FF4500, #FF8C00, #FFD700, #FFFACD)',
                borderRadius: '50% 50% 20% 20%',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
      {blown && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          className="text-lg mb-1"
        >
          💨
        </motion.div>
      )}

      {/* Candle body */}
      <div
        className="w-5 h-20 rounded-t-sm relative overflow-hidden"
        style={{
          background: `linear-gradient(to right, hsl(${index * 60}, 80%, 65%), hsl(${index * 60 + 20}, 80%, 75%))`,
        }}
      >
        {/* Wax drips */}
        <div className="absolute top-0 left-1 w-1 h-6 opacity-50"
          style={{ background: 'rgba(255,255,255,0.3)', borderRadius: '0 0 50% 50%' }}
        />
      </div>

      {/* Wick */}
      <div className="w-0.5 h-3 bg-gray-800 -mt-1" />
    </div>
  )
}

export default function BirthdayCake() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [floatingEmojis, setFloatingEmojis] = useState([])

  const handleCakeClick = () => {
    if (clicked) return
    setClicked(true)
    setShowConfetti(true)

    const emojis = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      emoji: ['❤️', '✨', '💖', '🎉', '🎊', '💫', '🌹'][Math.floor(Math.random() * 7)],
      x: Math.random() * 80 + 10,
      delay: Math.random() * 1,
    }))
    setFloatingEmojis(emojis)

    setTimeout(() => {
      setShowConfetti(false)
    }, 5000)
  }

  return (
    <section id="cake" className="relative py-24 px-6 overflow-hidden">
      {showConfetti && (
        <ReactConfetti
          width={window.innerWidth}
          height={window.innerHeight}
          colors={['#FF4D8D', '#8B5CF6', '#F59E0B', '#fb7185', '#FFD700']}
          numberOfPieces={250}
          recycle={false}
          gravity={0.15}
          style={{ position: 'fixed', top: 0, left: 0, zIndex: 100 }}
        />
      )}

      {/* Floating emojis from cake click */}
      {floatingEmojis.map((item) => (
        <motion.div
          key={item.id}
          className="fixed text-2xl pointer-events-none z-50"
          style={{ left: `${item.x}%`, bottom: '30%' }}
          animate={{ y: [0, -400], opacity: [1, 0], rotate: [0, 30] }}
          transition={{ duration: 2, delay: item.delay, ease: 'easeOut' }}
        >
          {item.emoji}
        </motion.div>
      ))}

      <div className="max-w-4xl mx-auto text-center">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 glass-pink rounded-full px-6 py-2 mb-6"
        >
          <span className="text-pink-400 text-sm font-medium tracking-widest uppercase">🎂 Make a Wish</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold text-white mb-4"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Birthday <span className="text-gradient">Cake</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-white/60 text-lg mb-16"
          style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '20px' }}
        >
          Close your eyes, make a wish, and blow out the candles ✨
        </motion.p>

        {/* 3D Cake */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 100, delay: 0.3 }}
          className="flex justify-center mb-8"
        >
          <motion.div
            className="cursor-pointer relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCakeClick}
          >
            {/* Glow ring */}
            <motion.div
              className="absolute -inset-8 rounded-full opacity-30 blur-xl pointer-events-none"
              animate={{
                background: [
                  'radial-gradient(circle, rgba(255,77,141,0.5), transparent)',
                  'radial-gradient(circle, rgba(139,92,246,0.5), transparent)',
                  'radial-gradient(circle, rgba(245,158,11,0.5), transparent)',
                  'radial-gradient(circle, rgba(255,77,141,0.5), transparent)',
                ],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            {/* Candles */}
            <div className="flex justify-center gap-4 mb-2 items-end relative z-10">
              {Array.from({ length: NUM_CANDLES }).map((_, i) => (
                <Candle key={i} index={i} />
              ))}
            </div>

            {/* Cake layers */}
            <div className="relative">
              {/* Top tier */}
              <div
                className="w-48 h-24 mx-auto rounded-xl mb-0 relative overflow-hidden shadow-2xl"
                style={{
                  background: 'linear-gradient(135deg, #FF4D8D, #ff6ba8)',
                  boxShadow: '0 10px 40px rgba(255,77,141,0.5), inset 0 2px 0 rgba(255,255,255,0.3)',
                }}
              >
                {/* Frosting drips */}
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-0 w-3 rounded-b-full"
                    style={{
                      left: `${i * 13 + 2}%`,
                      height: `${20 + Math.random() * 20}px`,
                      background: 'rgba(255,255,255,0.6)',
                    }}
                  />
                ))}
                <p className="text-white text-sm font-bold text-center pt-8" style={{ fontFamily: 'var(--font-dancing)', fontSize: '18px' }}>
                  Happy Birthday!
                </p>
              </div>

              {/* Bottom tier */}
              <div
                className="w-72 h-32 mx-auto rounded-xl relative overflow-hidden shadow-2xl"
                style={{
                  background: 'linear-gradient(135deg, #8B5CF6, #a78bfa)',
                  boxShadow: '0 15px 50px rgba(139,92,246,0.5), inset 0 2px 0 rgba(255,255,255,0.2)',
                }}
              >
                {/* Dots decoration */}
                <div className="absolute inset-0 flex items-center justify-center gap-3">
                  {['❤️', '🌹', '✨', '💕', '⭐'].map((e, i) => (
                    <motion.span
                      key={i}
                      className="text-2xl"
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                    >
                      {e}
                    </motion.span>
                  ))}
                </div>

                {/* Frosting drips */}
                {Array.from({ length: 12 }).map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-0 w-3 rounded-b-full"
                    style={{
                      left: `${i * 8.5 + 1}%`,
                      height: `${15 + Math.random() * 25}px`,
                      background: 'rgba(255,255,255,0.5)',
                    }}
                  />
                ))}
              </div>

              {/* Cake plate */}
              <div
                className="w-80 h-6 mx-auto rounded-full"
                style={{
                  background: 'linear-gradient(to bottom, #d4a843, #b8891f)',
                  boxShadow: '0 8px 25px rgba(212,168,67,0.5)',
                }}
              />
            </div>
          </motion.div>
        </motion.div>

        {/* Make a wish text */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.p
            className="text-3xl md:text-4xl font-bold text-white mb-3"
            style={{ fontFamily: 'var(--font-dancing)' }}
            animate={{
              textShadow: [
                '0 0 20px rgba(255,77,141,0.5)',
                '0 0 40px rgba(139,92,246,0.8)',
                '0 0 20px rgba(255,77,141,0.5)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            Make a Wish ❤️
          </motion.p>
          <p className="text-white/50 text-sm">
            {clicked ? '🎉 May all your wishes come true!' : 'Click the cake to celebrate!'}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
