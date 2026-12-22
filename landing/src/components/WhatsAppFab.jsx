import { motion } from "framer-motion";
import { waLink } from "../config.js";
import Icon from "./Icon.jsx";
export default function WhatsAppFab() {
  return (
    <motion.a className="fab" href={waLink()} target="_blank" rel="noopener" aria-label="WhatsApp"
      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 16 }} whileHover={{ scale: 1.06 }}>
      <Icon name="wa" size={24} /><span>ලියාපදිංචි වන්න</span>
    </motion.a>
  );
}
