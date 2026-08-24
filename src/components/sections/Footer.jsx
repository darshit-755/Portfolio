import React from "react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa6"
import { Mail } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border/50 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Darshit Parmar
          </p>
          <div className="flex items-center gap-4">
            <a href="https://github.com/darshit-755" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <FaGithub size={16} />
            </a>
            <a href="https://linkedin.com/in/darshitparmar" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
              <FaLinkedinIn size={16} />
            </a>
            <a href="mailto:darshit.parmar755@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors">
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
