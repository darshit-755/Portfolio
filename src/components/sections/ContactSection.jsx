import React from "react"
import { motion } from "framer-motion"
import { Mail, ArrowRight } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#161922]/30 border-t border-[#27272a] relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] bg-[#2dd4a8]/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-[#2dd4a8]/10 text-[#2dd4a8] mb-8 border border-[#2dd4a8]/20 shadow-[0_0_30px_rgba(45,212,168,0.15)]">
            <Mail size={32} />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold font-heading text-[#e4e4e7] mb-6">
            Let's build together.
          </h2>
          
          <p className="text-[#a1a1aa] text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            I'm currently looking for full-time opportunities as a Full Stack Developer.
            Whether you have a role in mind, a project to discuss, or just want to say hi, 
            my inbox is always open.
          </p>

          <a
            href="mailto:darshit.parmar755@gmail.com"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#e4e4e7] text-[#0f1117] font-bold text-sm tracking-wide rounded-full hover:bg-[#2dd4a8] transition-colors group"
          >
            SAY HELLO
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
