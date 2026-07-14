import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LETTER_TEXT = `My Dearest Love,

On this beautiful day that the universe gifted us — your birthday — I find myself overwhelmed with gratitude for simply having you in my life.

You are the most extraordinary person I have ever known. The way you laugh at the smallest things, the way your eyes light up when you're passionate about something, the way you make everyone around you feel seen and valued — these are the things I fall in love with more deeply every single day.

I want you to know that loving you is the greatest privilege of my life. You have made me a better person in ways I never thought possible. Your kindness is contagious, your warmth is infinite, and your love — oh, your love — it is the most precious gift I have ever received.

On this day, I promise you: endless adventures, countless laughter, quiet moments of peace, and a love that grows stronger with every sunrise we share together.

You deserve the entire universe, and while I cannot give you that, I give you everything I am — completely, wholly, and forever.

Happy Birthday, my love.

The world is so much more beautiful because you're in it. 

Forever and always yours,
With all my heart ❤️`

export default function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <section id="letter" className="relative py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass-pink rounded-full px-6 py-2 mb-6"
          >
            <span className="text-pink-400 text-sm font-medium tracking-widest uppercase">💌 From The Heart</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            A Love <span className="text-gradient">Letter</span>
          </motion.h2>
        </div>

        {/* Envelope */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="envelope"
                exit={{ opacity: 0, scale: 0.8 }}
                className="relative cursor-pointer"
                onClick={() => setIsOpen(true)}
              >
                <motion.div
                  className="relative w-80 h-52 md:w-96 md:h-64 rounded-2xl overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, #FF4D8D22, #8B5CF622)',
                    border: '2px solid rgba(255,77,141,0.3)',
                    boxShadow: '0 30px 80px rgba(255,77,141,0.2)',
                  }}
                  whileHover={{ scale: 1.04, boxShadow: '0 40px 100px rgba(255,77,141,0.4)' }}
                  animate={{
                    boxShadow: [
                      '0 30px 80px rgba(255,77,141,0.2)',
                      '0 30px 80px rgba(139,92,246,0.3)',
                      '0 30px 80px rgba(255,77,141,0.2)',
                    ],
                  }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  {/* Envelope flap top */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1/2 flex items-start justify-center pt-4"
                    style={{
                      background: 'linear-gradient(180deg, rgba(255,77,141,0.15), transparent)',
                      clipPath: 'polygon(0 0, 100% 0, 50% 60%)',
                    }}
                  >
                    <span className="text-3xl mt-2">💌</span>
                  </div>

                  {/* Envelope body */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <motion.div
                      className="text-6xl mb-3"
                      animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                      transition={{ duration: 3, repeat: Infinity }}
                    >
                      ✉️
                    </motion.div>
                    <p className="text-white/80 font-medium" style={{ fontFamily: 'var(--font-dancing)', fontSize: '20px' }}>
                      Click to open...
                    </p>
                    <p className="text-white/40 text-sm mt-1">A letter just for you 💕</p>
                  </div>

                  {/* Wax seal */}
                  <div className="absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center text-xl"
                    style={{ background: 'linear-gradient(135deg, #FF4D8D, #8B5CF6)', boxShadow: '0 4px 15px rgba(255,77,141,0.5)' }}
                  >
                    ❤️
                  </div>

                  {/* Shimmer */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12"
                    animate={{ x: ['-200%', '200%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  />
                </motion.div>
                <p className="text-center text-white/50 mt-4 text-sm">Click the envelope to read your letter</p>
              </motion.div>
            ) : (
              <motion.div
                key="letter"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 100 }}
                className="relative max-w-2xl w-full"
              >
                <div
                  className="rounded-3xl p-8 md:p-12 relative overflow-hidden"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
                    border: '1px solid rgba(255,77,141,0.25)',
                    boxShadow: '0 40px 100px rgba(255,77,141,0.15)',
                  }}
                >
                  {/* Paper lines */}
                  {Array.from({ length: 20 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute left-0 right-0 h-px opacity-5"
                      style={{ top: `${60 + i * 32}px`, background: 'rgba(255,77,141,0.5)' }}
                    />
                  ))}

                  {/* Letter header */}
                  <div className="text-center mb-8">
                    <motion.span
                      className="text-4xl"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      💌
                    </motion.span>
                    <div className="h-px bg-gradient-to-r from-transparent via-pink-400/30 to-transparent mt-4" />
                  </div>

                  {/* Letter content */}
                  <div className="letter-text whitespace-pre-line text-white/85" style={{ fontSize: '17px', lineHeight: '2' }}>
                    {LETTER_TEXT.split('\n').map((line, i) => (
                      <motion.p
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className={line.trim() === '' ? 'h-4' : ''}
                      >
                        {line}
                      </motion.p>
                    ))}
                  </div>

                  {/* Decorative footer */}
                  <div className="mt-8 flex items-center justify-center gap-3">
                    {['💕', '✨', '❤️', '✨', '💕'].map((e, i) => (
                      <motion.span
                        key={i}
                        className="text-xl"
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 2, delay: i * 0.2, repeat: Infinity }}
                      >
                        {e}
                      </motion.span>
                    ))}
                  </div>

                  {/* Glow overlay */}
                  <div className="absolute inset-0 rounded-3xl pointer-events-none"
                    style={{ background: 'radial-gradient(ellipse at top, rgba(255,77,141,0.05), transparent 60%)' }}
                  />
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="mt-4 mx-auto flex items-center gap-2 text-white/50 hover:text-white/80 transition-colors text-sm"
                >
                  ← Close letter
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
