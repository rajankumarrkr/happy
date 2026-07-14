import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const MESSAGES = [
  "You make every day brighter just by being in it...",
  "Your smile is the most beautiful thing I've ever seen...",
  "Every moment with you feels like a dream I never want to wake up from...",
  "You are my today and all of my tomorrows...",
  "In all the world, there is no heart for me like yours...",
]

export default function TypewriterText() {
  const [messageIndex, setMessageIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const currentMessage = MESSAGES[messageIndex]
    let timeout

    if (!isDeleting && charIndex < currentMessage.length) {
      timeout = setTimeout(() => {
        setDisplayText(currentMessage.slice(0, charIndex + 1))
        setCharIndex((prev) => prev + 1)
      }, 50)
    } else if (!isDeleting && charIndex === currentMessage.length) {
      timeout = setTimeout(() => setIsDeleting(true), 3000)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => {
        setDisplayText(currentMessage.slice(0, charIndex - 1))
        setCharIndex((prev) => prev - 1)
      }, 25)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setMessageIndex((prev) => (prev + 1) % MESSAGES.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, messageIndex])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.8 }}
      className="text-center max-w-2xl mx-auto px-4"
    >
      <p
        className="text-white/70 text-lg md:text-xl leading-relaxed"
        style={{ fontFamily: 'var(--font-cormorant)', fontSize: '22px', fontStyle: 'italic' }}
      >
        {displayText}
        <span className="typewriter-cursor" />
      </p>
    </motion.div>
  )
}
