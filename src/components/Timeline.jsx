import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const TIMELINE_EVENTS = [
  {
    id: 1,
    emoji: '❤️',
    title: 'First Conversation',
    description: 'The moment words became magic, and I knew something extraordinary had begun.',
    date: 'The very beginning',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 2,
    emoji: '🌹',
    title: 'First Meeting',
    description: 'Time stood still. My heart knew before my mind could comprehend — this is the one.',
    date: 'A day I\'ll never forget',
    color: 'from-rose-500 to-pink-600',
  },
  {
    id: 3,
    emoji: '🎁',
    title: 'First Gift',
    description: 'Not the gift itself, but the thought behind it — that\'s when I knew you truly see me.',
    date: 'A thoughtful surprise',
    color: 'from-purple-500 to-violet-500',
  },
  {
    id: 4,
    emoji: '🌙',
    title: 'Late Night Talks',
    description: 'Hours that felt like minutes. Stars as our witnesses, sharing every dream and secret.',
    date: 'Under the stars',
    color: 'from-indigo-500 to-blue-500',
  },
  {
    id: 5,
    emoji: '✨',
    title: 'Beautiful Memories',
    description: 'Every laugh, every adventure, every quiet moment — all treasured in my heart forever.',
    date: 'Countless moments',
    color: 'from-amber-400 to-yellow-500',
  },
  {
    id: 6,
    emoji: '💍',
    title: 'Forever Together',
    description: 'Today, tomorrow, and every day after — I choose you. Always and only you.',
    date: 'Now & always',
    color: 'from-pink-400 to-purple-500',
  },
]

function TimelineItem({ event, index }) {
  const [ref, inView] = useInView({ threshold: 0.3, triggerOnce: true })
  const isLeft = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -60 : 60 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, type: 'spring', stiffness: 80 }}
      className={`flex items-center gap-6 md:gap-12 ${isLeft ? 'flex-row' : 'flex-row-reverse'} mb-12`}
    >
      {/* Card */}
      <div className={`flex-1 ${isLeft ? 'text-right' : 'text-left'}`}>
        <motion.div
          className="glass-pink rounded-2xl p-6 relative overflow-hidden group hover:border-pink-400/40 transition-all duration-300"
          whileHover={{ scale: 1.03, y: -4 }}
          style={{ border: '1px solid rgba(255,77,141,0.15)' }}
        >
          {/* Shimmer */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />

          <span className="text-xs tracking-widest text-pink-400/60 uppercase font-medium">
            {event.date}
          </span>
          <h3
            className="text-xl font-bold text-white mt-1 mb-2"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {event.title}
          </h3>
          <p className="text-white/60 text-sm leading-relaxed" style={{ fontFamily: 'var(--font-cormorant)', fontSize: '16px', fontStyle: 'italic' }}>
            {event.description}
          </p>
        </motion.div>
      </div>

      {/* Center dot */}
      <div className="relative flex-shrink-0 flex flex-col items-center">
        <motion.div
          animate={inView ? { scale: [0, 1.3, 1] } : { scale: 0 }}
          transition={{ duration: 0.5 }}
          className={`w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center text-2xl shadow-lg`}
          style={{ boxShadow: '0 0 30px rgba(255,77,141,0.4)' }}
        >
          {event.emoji}
        </motion.div>
      </div>

      {/* Spacer for alternating layout */}
      <div className="flex-1 hidden md:block" />
    </motion.div>
  )
}

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24 px-6 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute left-1/2 top-24 bottom-24 -translate-x-1/2 timeline-line"
          style={{ width: 2 }}
        />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 glass-pink rounded-full px-6 py-2 mb-6"
          >
            <span className="text-pink-400 text-sm font-medium tracking-widest uppercase">🌹 Our Journey</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold text-white mb-4"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Our <span className="text-gradient">Love Story</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg max-w-xl mx-auto"
            style={{ fontFamily: 'var(--font-cormorant)', fontStyle: 'italic', fontSize: '20px' }}
          >
            Every chapter of us is my favorite part of the story
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {TIMELINE_EVENTS.map((event, index) => (
            <TimelineItem key={event.id} event={event} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
