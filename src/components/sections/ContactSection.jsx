import React from "react"
import { motion } from "framer-motion"

export function ContactSection() {
  return (
    <section id="contact" className="py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl text-[#ededed] mb-8 font-serif">
            Let's build something <span className="font-serif-italic text-[#888888]">great.</span>
          </h2>
          
          <p className="text-[#888888] text-[15px] leading-relaxed mb-12 max-w-xl mx-auto">
            I am currently open for full-time opportunities. If you are looking for a developer 
            who cares about the details, feel free to reach out.
          </p>

          <a
            href="mailto:darshit.parmar755@gmail.com"
            className="inline-block text-[14px] font-medium text-[#ededed] border-b border-[#ededed] pb-1 hover:text-[#888888] hover:border-[#888888] transition-colors"
          >
            darshit.parmar755@gmail.com
          </a>
        </motion.div>
      </div>
    </section>
  )
}
