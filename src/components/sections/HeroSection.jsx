import React from "react"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen pt-40 pb-20 flex flex-col justify-center">
      <div className="max-w-4xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl sm:text-6xl md:text-[5rem] text-[#ededed] leading-[1.05] mb-8 font-serif">
            Software engineer building <br className="hidden md:block" />
            <span className="text-[#888888] font-serif-italic">dependable systems.</span>
          </h1>

          <div className="max-w-xl">
            <p className="text-[#888888] text-[15px] leading-relaxed mb-12">
              I'm Darshit Parmar, a full-stack developer focused on MERN architecture, 
              multi-tenant platforms, and practical API design. Based in India.
            </p>

            <div className="flex items-center gap-6">
              <a
                href="mailto:darshit.parmar755@gmail.com"
                className="text-[13px] text-[#ededed] border-b border-[#ededed] pb-0.5 hover:text-[#888888] hover:border-[#888888] transition-colors"
              >
                Email
              </a>
              <a
                href="https://github.com/darshit-755"
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors"
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/darshitparmar"
                target="_blank"
                rel="noreferrer"
                className="text-[13px] text-[#888888] hover:text-[#ededed] transition-colors"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
