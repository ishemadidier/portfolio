import { motion } from "framer-motion"
import { ExternalLink, Github } from "lucide-react"

interface Project {
  title: string
  description: string
  tags: string[]
  liveUrl?: string
  repoUrl?: string
  featured?: boolean
}

const projects: Project[] = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution with product management, cart functionality, secure checkout, and admin dashboard.",
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
  },
  {
    title: "Task Management App",
    description:
      "A collaborative project management tool with real-time updates, drag-and-drop boards, and team workspaces.",
    tags: ["Next.js", "TypeScript", "Socket.io", "MongoDB"],
    liveUrl: "#",
    repoUrl: "#",
    featured: true,
  },
  {
    title: "Weather Dashboard",
    description:
      "A responsive weather application featuring interactive maps, 7-day forecasts, and location-based alerts.",
    tags: ["React", "OpenWeather API", "Tailwind CSS"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "Portfolio Generator",
    description:
      "A CLI tool that generates beautiful portfolio sites from a JSON configuration file with multiple themes.",
    tags: ["TypeScript", "Node.js", "Chalk"],
    repoUrl: "#",
  },
  {
    title: "Chat Application",
    description:
      "Real-time messaging platform with private channels, file sharing, and end-to-end encryption.",
    tags: ["React", "Express", "WebSocket", "Redis"],
    liveUrl: "#",
    repoUrl: "#",
  },
  {
    title: "AI Content Assistant",
    description:
      "An AI-powered writing assistant that helps create blog posts, marketing copy, and technical documentation.",
    tags: ["Python", "FastAPI", "OpenAI", "React"],
    liveUrl: "#",
    repoUrl: "#",
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-xs font-medium tracking-widest text-primary-400 uppercase">
            Projects
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Featured Work
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-surface-200/60">
            A selection of projects I've built or contributed to
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className={`group relative rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-all hover:border-primary-500/30 hover:bg-primary-500/5 ${
                project.featured ? "md:col-span-1" : ""
              }`}
            >
              {project.featured && (
                <span className="absolute right-4 top-4 rounded-full bg-primary-500/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-primary-400 uppercase">
                  Featured
                </span>
              )}

              <h3 className="mb-2 text-lg font-semibold text-white">
                {project.title}
              </h3>
              <p className="mb-4 text-sm leading-relaxed text-surface-200/50">
                {project.description}
              </p>

              <div className="mb-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md bg-white/5 px-2 py-1 text-[11px] font-medium text-surface-200/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-surface-200/50 transition-colors hover:text-white"
                  >
                    <Github size={14} />
                    Code
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-surface-200/50 transition-colors hover:text-white"
                  >
                    <ExternalLink size={14} />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
