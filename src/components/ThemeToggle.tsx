import { motion } from "framer-motion"
import { useStore } from "../store/useStore"

export default function ThemeToggle() {
  const { theme, toggleTheme } = useStore()
  
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggleTheme}
      className={`fixed top-8 right-8 z-50 p-4 rounded-full border border-border shadow-soft transition-all duration-300 ${
        theme === 'dark' ? 'bg-bg text-white' : 'bg-bg text-dark-h'
      }`}
    >
      <span className="text-2xl">{theme === 'dark' ? '🌙' : '☀️'}</span>
    </motion.button>
  )
}
