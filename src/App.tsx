import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import EngineeringApproach from './components/EngineeringApproach';
import DeveloperStats from './components/DeveloperStats';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import Lightbox from './components/Lightbox';

export default function App() {
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className="page-backdrop" aria-hidden="true" />
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects onOpenImage={setLightboxImage} />
        <EngineeringApproach />
        <DeveloperStats />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <Lightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </MotionConfig>
  );
}
