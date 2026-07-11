import { motion } from "framer-motion"
import { Code2, Palette, Zap, Users } from "lucide-react"

const highlights = [
  { icon: Code2, title: "Clean Code", desc: "Writing maintainable, well-structured code" },
  { icon: Palette, title: "UI/UX Focus", desc: "Crafting intuitive user experiences" },
  { icon: Zap, title: "Performance", desc: "Optimizing for speed and efficiency" },
  { icon: Users, title: "Collaboration", desc: "Working effectively in teams" },
]

export default function About() {
  return (
    <section id="about" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-xs font-medium tracking-widest text-primary-400 uppercase">
            About Me
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Building the future, one line at a time
          </h2>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg leading-relaxed text-surface-200/60">
              I'm a software developer with a deep passion for building modern web
              applications. From conceptualizing user interfaces to architecting
              backend systems, I enjoy every step of the development process.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-surface-200/60">
              With experience spanning frontend frameworks, backend APIs, and
              cloud infrastructure, I bring a full-stack perspective to every
              project. I believe in writing code that is not only functional but
              also readable and scalable.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["React", "TypeScript", "Node.js", "Python", "Tailwind CSS", "Git"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-surface-200/70"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </motion.div>

          {/* Highlight cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="rounded-2xl border border-white/5 bg-white/[0.02] p-5 transition-all hover:border-primary-500/30 hover:bg-primary-500/5"
              >
                <div className="mb-3 inline-flex rounded-lg bg-primary-500/10 p-2.5">
                  <Icon size={20} className="text-primary-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">{title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-surface-200/50">
                  {desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
