import { Heart } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a href="#" className="text-sm font-semibold text-white">
          <span className="text-primary-400">&lt;</span>Ishema
          <span className="text-primary-400"> /&gt;</span>
        </a>
        <p className="flex items-center gap-1.5 text-xs text-surface-200/40">
          Built with <Heart size={12} className="text-primary-400" /> by Ishema Didier
        </p>
        <p className="text-xs text-surface-200/30">
          &copy; {new Date().getFullYear()} All rights reserved.
        </p>
      </div>
    </footer>
  )
}
