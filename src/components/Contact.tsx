import { useState } from "react"
import { motion } from "framer-motion"
import { Send, Mail, MapPin, Github, Linkedin, Loader2, CheckCircle2 } from "lucide-react"

const FORMSUBMIT_EMAIL = "didierishema@gmail.com"

type Status = "idle" | "sending" | "sent" | "error"

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState<Status>("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("sending")

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${FORMSUBMIT_EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New message from ${form.name}`,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })

      if (!res.ok) throw new Error("Failed")

      setStatus("sent")
      setForm({ name: "", email: "", message: "" })
      setTimeout(() => setStatus("idle"), 4000)
    } catch {
      setStatus("error")
      setTimeout(() => setStatus("idle"), 4000)
    }
  }

  return (
    <section id="contact" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-xs font-medium tracking-widest text-primary-400 uppercase">
            Contact
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Let's Work Together
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-surface-200/60">
            Have a project in mind? I'd love to hear about it.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-12 lg:grid-cols-5">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6 lg:col-span-2"
          >
            {[
              { icon: Mail, label: "Email", value: FORMSUBMIT_EMAIL },
              { icon: MapPin, label: "Location", value: "Remote / Available Worldwide" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="rounded-lg bg-primary-500/10 p-2.5">
                  <Icon size={20} className="text-primary-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-surface-200/40 uppercase tracking-wider">
                    {label}
                  </p>
                  <p className="mt-0.5 text-sm text-white">{value}</p>
                </div>
              </div>
            ))}

            <div className="flex gap-3 pt-4">
              {[
                { icon: Github, href: "https://github.com/ishemadidier", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com/in/ishemadidier", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="rounded-lg border border-white/10 p-3 text-surface-200/50 transition-all hover:border-primary-500/50 hover:bg-primary-500/10 hover:text-primary-400"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-5 lg:col-span-3"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-medium text-surface-200/50"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-surface-200/30 outline-none transition-all focus:border-primary-500/50 focus:bg-primary-500/5 focus:ring-1 focus:ring-primary-500/25"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-medium text-surface-200/50"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-surface-200/30 outline-none transition-all focus:border-primary-500/50 focus:bg-primary-500/5 focus:ring-1 focus:ring-primary-500/25"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-medium text-surface-200/50"
              >
                Message
              </label>
              <textarea
                id="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-surface-200/30 outline-none transition-all focus:border-primary-500/50 focus:bg-primary-500/5 focus:ring-1 focus:ring-primary-500/25"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              disabled={status === "sending"}
              className={`inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-semibold shadow-lg transition-all disabled:cursor-not-allowed disabled:opacity-60 ${
                status === "sent"
                  ? "bg-emerald-600 text-white shadow-emerald-600/25"
                  : status === "error"
                    ? "bg-red-600 text-white shadow-red-600/25"
                    : "bg-primary-600 text-white shadow-primary-600/25 hover:bg-primary-500 hover:shadow-xl hover:shadow-primary-600/30"
              }`}
            >
              {status === "sending" && (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending...
                </>
              )}
              {status === "sent" && (
                <>
                  <CheckCircle2 size={16} /> Message Sent!
                </>
              )}
              {status === "error" && "Failed to send. Try again."}
              {status === "idle" && (
                <>
                  Send Message <Send size={16} />
                </>
              )}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
