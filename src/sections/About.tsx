import { motion } from "framer-motion"

export default function About() {
  return (
    <section id="about" className="py-24 px-4 bg-bg border-y border-border">
      <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-12">
        {/* Profile Image/Illustration placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-64 h-64 flex-shrink-0"
        >
          <div className="absolute inset-0 bg-accent rounded-2xl rotate-6 -z-10 opacity-20 shadow-lg shadow-accent/10" />
          <div className="w-full h-full bg-social-bg rounded-2xl overflow-hidden shadow-xl border border-border">
             <div className="w-full h-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center">
                 <span className="text-4xl">🧑‍💻</span>
             </div>
          </div>
        </motion.div>

        {/* About Text */}
        <motion.div
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-h">About Me</h2>
          <p className="text-lg leading-relaxed text-secondary mb-6">
            I'm a passionate developer building websites and applications that focus on modern design and user experience. 
            I love to experiment with 3D elements and smooth animations to make websites feel alive.
          </p>
          <p className="text-lg leading-relaxed text-secondary italic border-l-4 border-accent pl-4">
            "Design is not just what it looks like and feels like. Design is how it works."
          </p>
        </motion.div>
      </div>
    </section>
  )
}
