import React from "react"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedinIn } from "react-icons/fa6"
import { HiOutlineMail } from "react-icons/hi"

export function HeroSection() {
  return (
    <section className="min-h-[90vh] flex items-end pb-20 pt-32">
      <div className="max-w-5xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-sm text-[#e8734a] mb-6">Full Stack Developer</p>

          <h1 className="text-[clamp(2.5rem,7vw,5rem)] font-heading font-bold leading-[1.05] mb-8 max-w-4xl">
            I build web apps that<br />
            <span className="text-[#888]">actually work at scale.</span>
          </h1>

          <p className="text-[#888] text-lg max-w-xl leading-relaxed mb-10">
            MERN stack developer with hands-on experience shipping SaaS platforms,
            multi-tenant architectures, and payment systems. I write backend code
            that handles real money and frontend code that doesn't break.
          </p>

          <div className="flex items-center gap-5">
            <a href="https://github.com/darshit-755" target="_blank" rel="noreferrer" className="text-[#888] hover:text-[#e8e6e3] transition-colors" aria-label="GitHub">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com/in/darshitparmar" target="_blank" rel="noreferrer" className="text-[#888] hover:text-[#e8e6e3] transition-colors" aria-label="LinkedIn">
              <FaLinkedinIn size={20} />
            </a>
            <a href="mailto:darshit.parmar755@gmail.com" className="text-[#888] hover:text-[#e8e6e3] transition-colors" aria-label="Email">
              <HiOutlineMail size={22} />
            </a>
            <span className="h-px w-8 bg-[#333]" />
            <span className="font-mono text-xs text-[#555]">Botad, India</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
