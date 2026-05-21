import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicToggle({ muted, onToggle }) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.7 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.0, duration: 0.8 }}
      onClick={onToggle}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center"
      style={{
        background: "rgba(255,255,255,0.7)",
        border: "1px solid #E8E2D2",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        boxShadow: "0 14px 30px -12px rgba(58,40,20,0.25)",
        color: "#B8962E",
      }}
      aria-label={muted ? "Unmute music" : "Mute music"}
      data-testid="music-toggle"
    >
      {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
    </motion.button>
  );
}
