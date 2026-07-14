import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Music, ChevronUp, ChevronDown } from 'lucide-react'

// Songs list (uses free/royalty-free songs from a CDN or just metadata)
const SONGS = [
  { id: 1, title: 'Perfect', artist: 'Ed Sheeran', emoji: '🎵', duration: '4:23' },
  { id: 2, title: 'All of Me', artist: 'John Legend', emoji: '🎶', duration: '4:29' },
  { id: 3, title: 'A Thousand Years', artist: 'Christina Perri', emoji: '🎸', duration: '4:46' },
  { id: 4, title: 'Just the Way You Are', artist: 'Bruno Mars', emoji: '🎹', duration: '3:40' },
]

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(70)
  const [currentSong, setCurrentSong] = useState(0)
  const [isExpanded, setIsExpanded] = useState(false)
  const [progress, setProgress] = useState(35)
  const audioRef = useRef(null)

  const song = SONGS[currentSong]

  const togglePlay = () => setIsPlaying((p) => !p)
  const toggleMute = () => setIsMuted((m) => !m)
  const nextSong = () => setCurrentSong((s) => (s + 1) % SONGS.length)
  const prevSong = () => setCurrentSong((s) => (s - 1 + SONGS.length) % SONGS.length)

  return (
    <motion.div
      className="music-player z-50"
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: 'spring' }}
    >
      {/* Expand/collapse toggle */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <motion.div
            animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: 3, repeat: isPlaying ? Infinity : 0, ease: 'linear' }}
            className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-sm"
          >
            {song.emoji}
          </motion.div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold truncate">{song.title}</p>
            <p className="text-white/50 text-xs truncate">{song.artist}</p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded((e) => !e)}
          className="text-white/50 hover:text-white transition-colors p-1"
          aria-label={isExpanded ? 'Collapse player' : 'Expand player'}
        >
          {isExpanded ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </button>
      </div>

      {/* Progress bar */}
      <div className="mb-3">
        <div
          className="h-1 rounded-full bg-white/10 overflow-hidden cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            const x = e.clientX - rect.left
            setProgress((x / rect.width) * 100)
          }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #FF4D8D, #8B5CF6)',
            }}
            animate={isPlaying ? { width: [`${progress}%`, '100%'] } : {}}
            transition={isPlaying ? { duration: (1 - progress / 100) * 260, ease: 'linear' } : {}}
          />
        </div>
        <div className="flex justify-between mt-1">
          <span className="text-white/30 text-xs">
            {Math.floor((progress / 100) * 260 / 60)}:{String(Math.floor((progress / 100) * 260 % 60)).padStart(2, '0')}
          </span>
          <span className="text-white/30 text-xs">{song.duration}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <button
          onClick={prevSong}
          className="text-white/60 hover:text-white transition-colors"
          aria-label="Previous song"
        >
          ⏮
        </button>

        <motion.button
          id="music-play-btn"
          onClick={togglePlay}
          className="w-10 h-10 rounded-full flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #FF4D8D, #8B5CF6)' }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
        >
          {isPlaying ? <Pause size={16} className="text-white" /> : <Play size={16} className="text-white ml-0.5" />}
        </motion.button>

        <button
          onClick={nextSong}
          className="text-white/60 hover:text-white transition-colors"
          aria-label="Next song"
        >
          ⏭
        </button>

        <button
          onClick={toggleMute}
          className="text-white/60 hover:text-white transition-colors"
          aria-label={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>

      {/* Expanded: volume + song list */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            {/* Volume slider */}
            <div className="flex items-center gap-3 mt-4">
              <Volume2 size={14} className="text-white/50 flex-shrink-0" />
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : volume}
                onChange={(e) => setVolume(Number(e.target.value))}
                className="flex-1"
                aria-label="Volume control"
                style={{
                  background: `linear-gradient(to right, #FF4D8D ${isMuted ? 0 : volume}%, rgba(255,255,255,0.2) ${isMuted ? 0 : volume}%)`,
                }}
              />
              <span className="text-white/30 text-xs w-6">{isMuted ? 0 : volume}</span>
            </div>

            {/* Song list */}
            <div className="mt-4 space-y-1">
              {SONGS.map((s, i) => (
                <button
                  key={s.id}
                  onClick={() => { setCurrentSong(i); setProgress(0) }}
                  className={`w-full flex items-center gap-3 px-2 py-2 rounded-lg transition-all text-left ${
                    i === currentSong ? 'bg-pink-500/20' : 'hover:bg-white/5'
                  }`}
                >
                  <span className="text-sm">{s.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-medium truncate ${i === currentSong ? 'text-pink-400' : 'text-white/70'}`}>
                      {s.title}
                    </p>
                    <p className="text-xs text-white/30 truncate">{s.artist}</p>
                  </div>
                  <span className="text-xs text-white/30">{s.duration}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Equalizer animation when playing */}
      {isPlaying && (
        <div className="flex items-end gap-0.5 mt-3 h-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={i}
              className="flex-1 rounded-full"
              style={{ background: 'linear-gradient(to top, #FF4D8D, #8B5CF6)' }}
              animate={{ height: ['30%', '100%', '50%', '80%', '20%'] }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}
