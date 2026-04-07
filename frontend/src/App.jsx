import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time for the loading animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="loading" />
        ) : (
          <motion.div 
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="min-h-screen relative"
          >
            {/* Dark Mode Animated Background Blobs */}
            <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
              <div className="absolute top-[10%] left-[10%] w-[30vw] h-[30vw] rounded-full bg-purple-600/15 blur-[120px] animate-blob" />
              <div className="absolute top-[50%] right-[10%] w-[25vw] h-[25vw] rounded-full bg-blue-600/15 blur-[120px] animate-blob" style={{ animationDelay: '2s' }} />
              <div className="absolute top-[30%] left-[40%] w-[20vw] h-[20vw] rounded-full bg-pink-600/15 blur-[120px] animate-blob" style={{ animationDelay: '4s' }} />
            </div>

            <Navbar />
            <main>
              <Hero />
              <About />
              <Skills />
              <Experience />
              <Projects />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
