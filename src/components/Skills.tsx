import { motion } from "framer-motion"

interface Skill {
  name: string
  level: number
  category: string
}

const skills: Skill[] = [
  // Frontend
  { name: "React / Next.js", level: 90, category: "Frontend" },
  { name: "TypeScript", level: 88, category: "Frontend" },
  { name: "HTML / CSS / Tailwind", level: 92, category: "Frontend" },
  { name: "Vue.js", level: 70, category: "Frontend" },
  // Backend
  { name: "Node.js / Express", level: 85, category: "Backend" },
  { name: "Python / Django", level: 75, category: "Backend" },
  { name: "REST / GraphQL APIs", level: 82, category: "Backend" },
  { name: "PostgreSQL / MongoDB", level: 78, category: "Backend" },
  // DevOps & Tools
  { name: "Git / GitHub", level: 90, category: "Tools" },
  { name: "Docker", level: 72, category: "Tools" },
  { name: "CI/CD Pipelines", level: 75, category: "Tools" },
  { name: "Linux / Shell", level: 80, category: "Tools" },
]

const categories = ["Frontend", "Backend", "Tools"]

const categoryColors: Record<string, string> = {
  Frontend: "from-primary-400 to-primary-600",
  Backend: "from-accent-400 to-accent-600",
  Tools: "from-emerald-400 to-emerald-600",
}

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-xs font-medium tracking-widest text-primary-400 uppercase">
            Skills
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            My Technical Arsenal
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-surface-200/60">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: ci * 0.15, duration: 0.6 }}
              className="rounded-2xl border border-white/5 bg-white/[0.02] p-6"
            >
              <h3 className="mb-6 text-lg font-semibold text-white">{cat}</h3>
              <div className="space-y-5">
                {skills
                  .filter((s) => s.category === cat)
                  .map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: ci * 0.1 + i * 0.08, duration: 0.4 }}
                    >
                      <div className="mb-1.5 flex items-center justify-between">
                        <span className="text-sm font-medium text-surface-200/80">
                          {skill.name}
                        </span>
                        <span className="text-xs text-surface-200/40">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-white/5">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ delay: ci * 0.1 + i * 0.08 + 0.3, duration: 0.8, ease: "easeOut" }}
                          className={`h-full rounded-full bg-gradient-to-r ${categoryColors[cat]}`}
                        />
                      </div>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
