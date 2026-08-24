import React from "react"
import { motion } from "framer-motion"
import { Mail, MapPin, ArrowUpRight } from "lucide-react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa6"

export function ContactSection() {
  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium mb-3">Contact</p>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6">Let's work together.</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-10">
              I'm actively looking for full-time opportunities as a Full Stack Developer.
              If you're hiring or have a project in mind, I'd love to hear from you.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="space-y-4 mb-10"
          >
            <a
              href="mailto:darshit.parmar755@gmail.com"
              className="flex items-center gap-3 group text-foreground hover:text-primary transition-colors"
            >
              <div className="p-2.5 rounded-lg bg-accent border border-border group-hover:border-primary/40 transition-colors">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-sm font-medium">darshit.parmar755@gmail.com</p>
                <p className="text-xs text-muted-foreground">Email</p>
              </div>
              <ArrowUpRight size={16} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            <div className="flex items-center gap-3 text-foreground">
              <div className="p-2.5 rounded-lg bg-accent border border-border">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-sm font-medium">Botad, Gujarat, India</p>
                <p className="text-xs text-muted-foreground">Location</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="flex items-center gap-3"
          >
            <a
              href="https://github.com/darshit-755"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
            >
              <FaGithub size={16} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/darshitparmar"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-all"
            >
              <FaLinkedinIn size={16} />
              LinkedIn
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
