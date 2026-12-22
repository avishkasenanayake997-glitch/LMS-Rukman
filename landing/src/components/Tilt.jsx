import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
export default function Tilt({ children, className = "", max = 8, ...rest }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useSpring(useTransform(y, [-.5, .5], [max, -max]), { stiffness: 200, damping: 18 });
  const ry = useSpring(useTransform(x, [-.5, .5], [-max, max]), { stiffness: 200, damping: 18 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    x.set(px - .5); y.set(py - .5);
    e.currentTarget.style.setProperty("--mx", px * 100 + "%");
    e.currentTarget.style.setProperty("--my", py * 100 + "%");
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.div className={className} style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      onMouseMove={move} onMouseLeave={leave} whileHover={{ y: -6 }} {...rest}>
      {children}
    </motion.div>
  );
}
