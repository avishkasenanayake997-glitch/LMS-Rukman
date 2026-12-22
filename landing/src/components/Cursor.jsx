import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
export default function Cursor() {
  const x = useMotionValue(-500), y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 90, damping: 20 }), sy = useSpring(y, { stiffness: 90, damping: 20 });
  useEffect(() => {
    const m = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", m);
    return () => window.removeEventListener("mousemove", m);
  }, []);
  return <motion.div className="cursor-glow" style={{ x: sx, y: sy }} />;
}
