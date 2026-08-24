import React from "react"
import { motion } from "framer-motion"
import { ExternalLink } from "lucide-react"
import { FaGithub } from "react-icons/fa6"

const projects = [
  {
    title: "ZepoManage",
    subtitle: "Subscription Management SaaS",
    tech: ["MERN", "Socket.io", "React Query", "Node-cron", "Razorpay", "WhatsApp API", "Recharts"],
    github: "https://github.com/darshit-755",
    live: null,
    highlights: [
      "Architected a multi-portal subscription platform for Super Admins, internal staff, and client organizations with real-time updates via Socket.io.",
      "Designed a Node-cron-based dunning engine to automate subscription renewals, grace-period transitions, payment retries, and account expirations.",
      "Integrated Razorpay webhooks for payment-status validation and automated PDF invoice generation.",
      "Built role-based admin dashboards with Recharts visualizations for revenue, subscription, and user-growth analytics.",
      "Integrated WhatsApp API for automated notifications — payment confirmations, credential delivery, and overdue reminders.",
    ],
  },
  {
    title: "Multi-Tenant E-Learning Platform",
    subtitle: "Academic Management System",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Google OAuth", "Tailwind CSS"],
    github: "https://github.com/darshit-755",
    live: "https://multi-tenant-e-learning-platform.vercel.app",
    highlights: [
      "Designed a multi-tenant architecture supporting Super Admin, Tenant, Tutor, and Student roles with strict tenant-scoped data isolation.",
      "Implemented shared API and state-management workflows across four role-specific portals for consistent academic records and notifications.",
      "Integrated JWT and Google OAuth with middleware-enforced RBAC across all role-specific routes.",
      "Automated academic workflows including class scheduling, attendance tracking, and scheduled email notifications.",
      "Deployed isolated frontend and backend services using Vercel and Render with environment-specific configuration.",
    ],
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="h-[1px] w-8 bg-[#2dd4a8]"></span>
            <p className="text-sm tracking-widest text-[#2dd4a8] uppercase font-semibold">Featured Work</p>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-heading text-[#e4e4e7]">Projects.</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#161922] border border-[#27272a] rounded-3xl p-8 hover:border-[#2dd4a8]/50 transition-all duration-300 group flex flex-col h-full"
            >
              <div className="flex items-start justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold font-heading text-[#e4e4e7] group-hover:text-[#2dd4a8] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#a1a1aa] mt-1">{project.subtitle}</p>
                </div>
                <div className="flex items-center gap-3">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="p-2 rounded-full bg-[#0f1117] border border-[#27272a] text-[#a1a1aa] hover:text-[#2dd4a8] hover:border-[#2dd4a8]/50 transition-all">
                      <FaGithub size={16} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="p-2 rounded-full bg-[#0f1117] border border-[#27272a] text-[#a1a1aa] hover:text-[#2dd4a8] hover:border-[#2dd4a8]/50 transition-all">
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, i) => (
                  <span key={i} className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-[#2dd4a8]/10 text-[#2dd4a8] border border-[#2dd4a8]/20">
                    {tech}
                  </span>
                ))}
              </div>

              <ul className="space-y-3 mt-auto">
                {project.highlights.map((highlight, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-[#a1a1aa] leading-relaxed">
                    <span className="text-[#2dd4a8] mt-1.5 shrink-0 text-[10px]">■</span>
                    {highlight}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
