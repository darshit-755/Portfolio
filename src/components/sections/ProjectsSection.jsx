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
    live: "https://multi-tenant-e-learning.vercel.app",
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
    <section id="projects" className="section-padding relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium mb-3">Work</p>
          <h2 className="text-3xl md:text-4xl font-bold font-heading">Featured Projects</h2>
        </motion.div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="glass-card p-6 md:p-8 group hover:border-primary/30 transition-all duration-500">
                {/* Header */}
                <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold font-heading text-foreground group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">{project.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <FaGithub size={16} />
                        <span className="hidden sm:inline">Source</span>
                      </a>
                    )}
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors"
                      >
                        <ExternalLink size={15} />
                        <span className="hidden sm:inline">Live</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-2.5">
                  {project.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed">
                      <span className="text-primary mt-1.5 shrink-0">
                        <svg width="6" height="6" viewBox="0 0 6 6" fill="currentColor"><rect width="6" height="6" rx="1" /></svg>
                      </span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
