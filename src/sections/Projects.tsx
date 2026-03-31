import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { getRepos } from "../utils/github"

export default function Projects() {
  const [repos, setRepos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    // Replace with your GitHub username
    getRepos("sachidanandaDhal").then(data => {
      setRepos(data.slice(0, 6)) // Get top 6 repos
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  return (
    <section id="projects" className="py-24 px-4 bg-bg border-y border-border">
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-h mb-6">Open Source Projects</h2>
        <p className="text-xl text-secondary">
          Fetched directly from my GitHub.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-12">
           <div className="animate-spin text-accent text-5xl">🔄</div>
        </div>
      ) : (
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {repos.map((repo, index) => (
            <motion.div
              key={repo.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-social-bg border border-border shadow-lg flex flex-col justify-between hover:border-accent transition-colors group cursor-pointer"
              onClick={() => window.open(repo.html_url, '_blank')}
            >
              <div>
                <h3 className="text-2xl font-bold text-h mb-4 truncate group-hover:text-accent">
                  {repo.name}
                </h3>
                <p className="text-secondary opacity-80 mb-6 flex-grow line-clamp-3">
                  {repo.description || "No description provided."}
                </p>
              </div>
              <div className="flex justify-between items-center mt-4">
                 <span className="text-sm font-bold text-accent">{repo.language || "TypeScript"}</span>
                 <span className="text-sm text-secondary">⭐ {repo.stargazers_count}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}
