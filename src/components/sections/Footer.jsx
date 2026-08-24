import React from "react"
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-background py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <a href="#" className="text-2xl font-heading font-bold text-gradient inline-block mb-2">
              DP.
            </a>
            <p className="text-muted-foreground text-sm">
              &copy; {currentYear} Darshit Parmar. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 glass rounded-full text-muted-foreground hover:text-primary hover:bg-white/10 transition-all">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 glass rounded-full text-muted-foreground hover:text-secondary hover:bg-white/10 transition-all">
              <FaLinkedin size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="p-2 glass rounded-full text-muted-foreground hover:text-primary hover:bg-white/10 transition-all">
              <FaXTwitter size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
