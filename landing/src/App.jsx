import { motion, useScroll, useSpring } from "framer-motion";
import Cursor from "./components/Cursor.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Batches from "./components/Batches.jsx";
import Stats from "./components/Stats.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Lecturers from "./components/Lecturers.jsx";
import Results from "./components/Results.jsx";
import Exams from "./components/Exams.jsx";
import CTA from "./components/CTA.jsx";
import Footer from "./components/Footer.jsx";
import WhatsAppFab from "./components/WhatsAppFab.jsx";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Batches />
        <Stats />
        <HowItWorks />
        <Lecturers />
        <Results />
        <Exams />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
