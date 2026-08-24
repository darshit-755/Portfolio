import React from "react"
import { motion } from "framer-motion"

const NAV_LINKS = [
  { name: "Experience", href: "#experience" },
  { name: "Work", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
]

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="absolute top-0 left-0 right-0 z-50 pt-10"
    >
      <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <a href="#" className="text-sm font-medium tracking-wide text-[#ededed] hover:opacity-70 transition-opacity">
          darshit parmar
        </a>

        <nav className="flex items-center gap-6 md:gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}
