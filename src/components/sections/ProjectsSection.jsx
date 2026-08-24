import React from "react"
import { motion } from "framer-motion"

const projects = [
  {
    title: "ZepoManage",
    description: "Architected a multi-portal SaaS for subscription management. Features a Node-cron dunning engine for automated renewals, Razorpay webhook integration for payment validation, and Socket.io for real-time updates across client organizations.",
    tech: "MERN, Socket.io, React Query, Node-cron, Razorpay",
    link: "https://github.com/darshit-755",
    linkText: "View Code"
  },
  {
    title: "Multi-Tenant E-Learning Platform",
    description: "Designed a multi-tenant academic management system supporting Super Admin, Tenant, Tutor, and Student roles with strict data isolation. Integrated JWT/Google OAuth with middleware-enforced RBAC. Deployed via Vercel and Render.",
    tech: "React, Node.js, Express, MongoDB, Google OAuth",
    link: "https://multi-tenant-e-learning-platform.vercel.app",
    linkText: "Live Site"
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-sm font-medium text-[#888888] tracking-widest uppercase mb-2">Selected Work</h2>
        </motion.div>

        <div className="flex flex-col border-t border-[#222222]">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="py-12 border-b border-[#222222] flex flex-col md:flex-row gap-4 md:gap-16 group"
            >
              <div className="md:w-48 shrink-0">
                <h3 className="text-xl font-serif text-[#ededed] group-hover:text-[#888888] transition-colors">{project.title}</h3>
                <p className="font-mono text-xs text-[#666666] mt-3">{project.tech}</p>
              </div>
              
              <div className="flex-1">
                <p className="text-[14px] text-[#888888] leading-relaxed mb-6">
                  {project.description}
                </p>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[13px] font-medium text-[#ededed] border-b border-[#ededed] pb-0.5 hover:text-[#888888] hover:border-[#888888] transition-colors"
                >
                  {project.linkText}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
