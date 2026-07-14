import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ZoomIn } from 'lucide-react'

// Gallery items with gradient placeholder backgrounds
const GALLERY_ITEMS = [
  { id: 1, emoji: '🌅', label: 'Golden Sunrise', color: 'from-orange-400 to-pink-500', rotate: -2, height: 'h-48' },
  { id: 2, emoji: '🌹', label: 'My Favourite Flower', color: 'from-pink-500 to-rose-600', rotate: 1, height: 'h-64' },
  { id: 3, emoji: '🌊', label: 'Beach Memories', color: 'from-blue-400 to-cyan-500', rotate: -1, height: 'h-52' },
  { id: 4, emoji: '🌸', label: 'Spring Blossoms', color: 'from-pink-300 to-purple-400', rotate: 2, height: 'h-44' },
  { id: 5, emoji: '🌙', label: 'Moonlit Nights', color: 'from-indigo-600 to-purple-700', rotate: -2, height: 'h-60' },
  { id: 6, emoji: '🍂', label: 'Autumn Walks', color: 'from-amber-400 to-orange-600', rotate: 1, height: 'h-48' },
  { id: 7, emoji: '⭐', label: 'Stargazing', color: 'from-slate-700 to-blue-900', rotate: 0, height: 'h-56' },
  { id: 8, emoji: '🌺', label: 'Beautiful Moments', color: 'from-red-400 to-pink-600', rotate: -1, height: 'h-44' },
  { id: 9, emoji: '🦋', label: 'Free Spirit', color: 'from-violet-400 to-purple-600', rotate: 2, height: 'h-52' },
  { id: 10, emoji: '🌈', label: 'After the Rain', color: 'from-pink-400 via-purple-400 to-blue-400', rotate: -2, height: 'h-48' },
]

function PolaroidCard({ item, onClick }) {
  return (
    <motion.div
      className="masonry-item"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="polaroid cursor-pointer relative group"
        style={{ transform: `rotate(${item.rotate}deg)` }}
        whileHover={{
          scale: 1.06,
          rotate: 0,
          zIndex: 10,
          boxShadow: '0 40px 80px rgba(255, 77, 141, 0.4)',
        }}
        onClick={() => onClick(item)}
        role="button"
        aria-label={`View memory: ${item.label}`}
      >
        {/* Image placeholder */}
        <div className={`bg-gradient-to-br ${item.color} ${item.height} flex flex-col items-center justify-center relative overflow-hidden`}>
          <span className="text-6xl mb-2 select-none">{item.emoji}</span>
          {/* Shimmer */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 group-hover:translate-x-full transition-transform duration-700" />
          {/* Zoom icon */}
          <div className="absolute top-2 right-2 bg-white/20 backdrop-blur-sm rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <ZoomIn size={14} className="text-white" />
          </div>
        </div>
        {/* Caption */}
        <p className="text-center text-gray-700 text-xs font-medium mt-3 font-dancing tracking-wide" style={{ fontFamily: 'var(--font-dancing)' }}>
          {item.label}
        </p>
        {/* Date stamp */}
        <p className="text-center text-gray-400 text-xs mt-1">2024 ✦ forever</p>
      </motion.div>
    </motion.div>
  )
}

export default function MemoryGallery() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="gallery" className="relative py-24 px-6">
      {/* Section header */}
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 glass-pink rounded-full px-6 py-2 mb-6"
        >
          <span className="text-pink-400 text-sm font-medium tracking-widest uppercase">📸 Our Story</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold text-white mb-4"
          style={{ fontFamily: 'var(--font-playfair)' }}
        >
          Memory <span className="text-gradient">Gallery</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-white/60 text-lg max-w-xl mx-auto"
          style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '20px' }}
        >
          Every picture holds a thousand words, but none enough to describe how perfect you are
        </motion.p>
      </div>

      {/* Masonry gallery */}
      <div className="masonry max-w-6xl mx-auto">
        {GALLERY_ITEMS.map((item) => (
          <PolaroidCard key={item.id} item={item} onClick={setSelected} />
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300 }}
              className="relative max-w-sm w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="polaroid">
                <div className={`bg-gradient-to-br ${selected.color} h-80 flex items-center justify-center`}>
                  <span className="text-9xl">{selected.emoji}</span>
                </div>
                <p className="text-center text-gray-700 text-lg font-bold mt-4" style={{ fontFamily: 'var(--font-dancing)' }}>
                  {selected.label}
                </p>
                <p className="text-center text-gray-400 text-sm mt-1">A beautiful memory ❤️</p>
              </div>
              <button
                className="absolute -top-4 -right-4 w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-pink-600 transition-colors"
                onClick={() => setSelected(null)}
                aria-label="Close lightbox"
              >
                <X size={18} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
