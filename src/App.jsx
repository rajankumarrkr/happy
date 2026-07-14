import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import StarBackground from './components/StarBackground'
import LandingScreen from './components/LandingScreen'
import HeroSection from './components/HeroSection'
import MemoryGallery from './components/MemoryGallery'
import LoveLetter from './components/LoveLetter'
import Timeline from './components/Timeline'
import ReasonsILoveYou from './components/ReasonsILoveYou'
import MusicPlayer from './components/MusicPlayer'
import BirthdayCake from './components/BirthdayCake'
import SurpriseSection from './components/SurpriseSection'
import Footer from './components/Footer'

const SECTION_DIVIDER = () => (
  <div className="relative py-4">
    <div className="section-divider" />
  </div>
)

export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)' }}>
      {/* Persistent star background */}
      <StarBackground />

      {/* Global animated gradient background */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-30"
        style={{
          background: 'radial-gradient(ellipse at 20% 20%, rgba(139,92,246,0.15) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(255,77,141,0.15) 0%, transparent 50%)',
        }}
      />

      {/* Landing Screen */}
      <AnimatePresence>
        {!isOpen && (
          <LandingScreen onOpen={() => setIsOpen(true)} />
        )}
      </AnimatePresence>

      {/* Main content */}
      <AnimatePresence>
        {isOpen && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative z-10"
          >
            <HeroSection />
            <SECTION_DIVIDER />
            <MemoryGallery />
            <SECTION_DIVIDER />
            <LoveLetter />
            <SECTION_DIVIDER />
            <Timeline />
            <SECTION_DIVIDER />
            <ReasonsILoveYou />
            <SECTION_DIVIDER />
            <BirthdayCake />
            <SECTION_DIVIDER />
            <SurpriseSection />
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>

      {/* Floating Music Player - always visible after open */}
      <AnimatePresence>
        {isOpen && <MusicPlayer />}
      </AnimatePresence>
    </div>
  )
}
