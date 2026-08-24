import React from "react"
import { motion } from "framer-motion"
import { Terminal } from "lucide-react"
import { FaGithub, FaLinkedinIn, FaXTwitter, FaEnvelope } from "react-icons/fa6"

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen pt-32 pb-20 flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
        {/* Left Column: Text & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161922] border border-[#27272a] mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2dd4a8] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2dd4a8]"></span>
            </span>
            <span className="text-xs font-semibold tracking-[0.1em] text-[#a1a1aa] uppercase">
              Open to opportunities
            </span>
          </div>

          <h1 className="text-5xl md:text-[3.5rem] font-bold font-heading leading-[1.1] mb-6 text-[#e4e4e7]">
            Building crisp web experiences and dependable systems.
          </h1>

          <p className="text-lg text-[#a1a1aa] leading-relaxed mb-10">
            I'm Darshit Parmar, a Full Stack Developer focused on building scalable MERN stack 
            applications, multi-tenant architectures, and product-minded SaaS platforms that 
            actually solve business problems.
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-16">
            <a
              href="#projects"
              className="px-8 py-3 bg-[#2dd4a8] text-[#0f1117] font-bold text-sm tracking-wide rounded-full hover:bg-[#1a9e7e] transition-colors shadow-[0_0_20px_rgba(45,212,168,0.3)]"
            >
              VIEW PROJECTS
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-[#27272a] text-[#e4e4e7] font-bold text-sm tracking-wide rounded-full hover:border-[#2dd4a8] hover:text-[#2dd4a8] transition-colors"
            >
              LET'S TALK
            </a>
          </div>

          <div className="flex items-center gap-12 border-t border-[#27272a] pt-6">
            <div>
              <p className="text-[10px] tracking-widest text-[#71717a] uppercase mb-1">Location</p>
              <p className="text-sm font-medium text-[#e4e4e7]">Botad, India</p>
            </div>
            <div>
              <p className="text-[10px] tracking-widest text-[#71717a] uppercase mb-1">Focus</p>
              <p className="text-sm font-medium text-[#e4e4e7]">MERN + SaaS Architecture</p>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Profile Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative lg:ml-auto w-full max-w-md"
        >
          {/* Subtle glow behind card */}
          <div className="absolute inset-0 bg-[#2dd4a8]/5 rounded-3xl blur-2xl -z-10" />
          
          <div className="bg-[#161922] border border-[#27272a] rounded-3xl p-8 shadow-xl relative overflow-hidden">
            {/* Top accent line */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#2dd4a8]/50 to-transparent opacity-50" />
            
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#2dd4a8]/10 flex items-center justify-center border border-[#2dd4a8]/20 text-[#2dd4a8]">
                <Terminal size={24} />
              </div>
              <div>
                <p className="text-[10px] tracking-widest text-[#71717a] uppercase mb-1">Currently</p>
                <h3 className="text-[#e4e4e7] font-bold">Full Stack Developer</h3>
              </div>
            </div>

            <ul className="space-y-4 mb-10">
              <li className="flex items-start gap-3 text-sm text-[#a1a1aa] leading-relaxed">
                <span className="text-[#2dd4a8] mt-1.5 shrink-0">●</span>
                Focused on modern MERN stacks, system design basics, and practical APIs.
              </li>
              <li className="flex items-start gap-3 text-sm text-[#a1a1aa] leading-relaxed">
                <span className="text-[#e8734a] mt-1.5 shrink-0">■</span>
                Comfortable collaborating on clean UIs and reliable backend flows.
              </li>
              <li className="flex items-start gap-3 text-sm text-[#a1a1aa] leading-relaxed">
                <span className="text-[#2dd4a8] mt-1.5 shrink-0">●</span>
                Always exploring new tools to level up product delivery.
              </li>
            </ul>

            <div className="flex items-center gap-4 pt-6 border-t border-[#27272a]">
              <a href="https://github.com/darshit-755" target="_blank" rel="noreferrer" className="text-[#71717a] hover:text-[#e4e4e7] transition-colors">
                <FaGithub size={18} />
              </a>
              <a href="https://linkedin.com/in/darshitparmar" target="_blank" rel="noreferrer" className="text-[#71717a] hover:text-[#e4e4e7] transition-colors">
                <FaLinkedinIn size={18} />
              </a>
              <a href="#" className="text-[#71717a] hover:text-[#e4e4e7] transition-colors">
                <FaXTwitter size={18} />
              </a>
              <a href="mailto:darshit.parmar755@gmail.com" className="text-[#71717a] hover:text-[#e4e4e7] transition-colors">
                <FaEnvelope size={18} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
