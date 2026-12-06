import React from "react"

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#fafaf8]/90 backdrop-blur-sm border-b border-[#e7e5e4]">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="text-sm font-medium tracking-tight text-[#141413]">
          Darshit Parmar
        </a>

        <nav className="flex items-center gap-6 text-[13px] text-[#57534e]">
          <a href="#projects" className="hover:text-[#141413] transition-colors">Work</a>
          <a href="#experience" className="hover:text-[#141413] transition-colors">Experience</a>
          <a href="#skills" className="hover:text-[#141413] transition-colors">Skills</a>
          <a href="#contact" className="hover:text-[#141413] transition-colors">Contact</a>
        </nav>
      </div>
    </header>
  )
}
