import React from "react"
import { FaGithub, FaLinkedinIn, FaXTwitter, FaEnvelope } from "react-icons/fa6"

export function Footer() {
  return (
    <footer className="border-t border-[#27272a] bg-[#0f1117] py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <a href="#" className="flex flex-col mb-2">
            <span className="font-heading font-bold text-lg tracking-widest text-[#e4e4e7] uppercase leading-none">
              Darshit
            </span>
            <span className="font-heading text-[10px] tracking-[0.2em] text-[#a1a1aa] uppercase mt-1">
              Parmar
            </span>
          </a>
          <p className="text-xs text-[#71717a]">
            © {new Date().getFullYear()} All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://github.com/darshit-755" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-[#161922] border border-[#27272a] text-[#a1a1aa] hover:text-[#2dd4a8] hover:border-[#2dd4a8]/50 transition-all">
            <FaGithub size={16} />
          </a>
          <a href="https://linkedin.com/in/darshitparmar" target="_blank" rel="noreferrer" className="p-2 rounded-full bg-[#161922] border border-[#27272a] text-[#a1a1aa] hover:text-[#2dd4a8] hover:border-[#2dd4a8]/50 transition-all">
            <FaLinkedinIn size={16} />
          </a>
          <a href="#" className="p-2 rounded-full bg-[#161922] border border-[#27272a] text-[#a1a1aa] hover:text-[#2dd4a8] hover:border-[#2dd4a8]/50 transition-all">
            <FaXTwitter size={16} />
          </a>
          <a href="mailto:darshit.parmar755@gmail.com" className="p-2 rounded-full bg-[#161922] border border-[#27272a] text-[#a1a1aa] hover:text-[#2dd4a8] hover:border-[#2dd4a8]/50 transition-all">
            <FaEnvelope size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
