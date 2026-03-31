import { motion } from "framer-motion"

const skills = [
  { name: "React", icon: "⚛️" },
  { name: "JavaScript", icon: "🟨" },
  { name: "TypeScript", icon: "🟦" },
  { name: "Three.js", icon: "🧊" },
  { name: "Node.js", icon: "🟢" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Zustand", icon: "🔄" },
  { name: "Framer Motion", icon: "🎬" }
]

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-4">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-h mb-6">Skills & Technologies</h2>
        <p className="text-xl text-secondary opacity-80">
          The tools I use to bring ideas to life.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.05, y: -5 }}
            transition={{ delay: index * 0.1 }}
            className="p-8 rounded-3xl bg-social-bg border border-border shadow-soft flex flex-col items-center gap-4 group"
          >
            <span className="text-5xl group-hover:scale-125 transition-transform duration-300">
              {skill.icon}
            </span>
            <span className="font-bold text-xl text-h">{skill.name}</span>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
