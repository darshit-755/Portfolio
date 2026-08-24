import React from "react"
import { motion } from "framer-motion"
import { FaGithub, FaLinkedinIn } from "react-icons/fa6"
import { HiOutlineMail } from "react-icons/hi"

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-[#0d0d0d]">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="font-mono text-sm text-[#e8734a] mb-3">Contact</p>
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Get in touch</h2>
          <p className="text-[#888] text-lg max-w-lg leading-relaxed mb-10">
            Looking for full-time opportunities as a Full Stack Developer.
            Got a role or a project? Let's talk.
          </p>

          <a
            href="mailto:darshit.parmar755@gmail.com"
            className="inline-block text-[#e8e6e3] text-lg md:text-xl font-medium border-b border-[#333] pb-1 hover:text-[#e8734a] hover:border-[#e8734a] transition-colors duration-300"
          >
            darshit.parmar755@gmail.com
          </a>

          <div className="flex items-center gap-5 mt-10">
            <a href="https://github.com/darshit-755" target="_blank" rel="noreferrer" className="text-[#555] hover:text-[#e8e6e3] transition-colors">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com/in/darshitparmar" target="_blank" rel="noreferrer" className="text-[#555] hover:text-[#e8e6e3] transition-colors">
              <FaLinkedinIn size={20} />
            </a>
            <a href="mailto:darshit.parmar755@gmail.com" className="text-[#555] hover:text-[#e8e6e3] transition-colors">
              <HiOutlineMail size={22} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
