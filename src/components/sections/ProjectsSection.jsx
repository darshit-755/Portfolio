import React from "react"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { FaGithub } from "react-icons/fa6"

const projects = [
  {
    num: "01",
    title: "ZepoManage",
    type: "Subscription Management SaaS",
    tech: "MERN · Socket.io · Razorpay · WhatsApp API · React Query · Recharts",
    description:
      "A multi-portal subscription platform with automated dunning, Razorpay payment webhooks, WhatsApp notifications, and role-based admin dashboards with analytics.",
    points: [
      "Built a cron-based engine for automated renewals, grace periods, retries, and account expirations",
      "Integrated Razorpay webhooks for payment validation and auto-generated PDF invoices",
      "Real-time updates via Socket.io with React Query for server-state caching",
      "WhatsApp API integration for payment confirmations and overdue reminders",
      "Revenue, subscription, and growth analytics dashboards with Recharts",
    ],
    github: "https://github.com/darshit-755",
    live: null,
  },
  {
    num: "02",
    title: "Multi-Tenant E-Learning Platform",
    type: "Academic Management System",
    tech: "React.js · Node.js · Express · MongoDB · JWT · Google OAuth · Tailwind",
    description:
      "A multi-tenant architecture with four role-scoped portals, OAuth authentication, RBAC middleware, and automated academic workflows — deployed on Vercel + Render.",
    points: [
      "Tenant-scoped data isolation across Super Admin, Tenant, Tutor, and Student roles",
      "JWT + Google OAuth with middleware-enforced RBAC on all routes",
      "Shared API layer keeping records, schedules, and notifications consistent across portals",
      "Automated class scheduling, attendance tracking, and email notifications",
      "Isolated frontend/backend deployment with environment-specific configs",
    ],
    github: "https://github.com/darshit-755",
    live: "https://multi-tenant-e-learning-platform.vercel.app",
  },
]

export function ProjectsSection() {
  return (
    <section id="work" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-sm text-[#e8734a] mb-3"
        >
          Projects
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-heading font-bold mb-16"
        >
          Things I've built
        </motion.h2>

        <div className="space-y-0">
          {projects.map((project, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="border-t border-[#1e1e1e] py-10 group"
            >
              <div className="flex items-start justify-between gap-6 mb-4">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-[#555]">{project.num}</span>
                  <div>
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-[#e8e6e3] group-hover:text-[#e8734a] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#888] mt-1">{project.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 pt-1">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-[#555] hover:text-[#e8e6e3] transition-colors">
                      <FaGithub size={18} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="text-[#555] hover:text-[#e8734a] transition-colors">
                      <ArrowUpRight size={18} />
                    </a>
                  )}
                </div>
              </div>

              <p className="font-mono text-xs text-[#555] mb-4">{project.tech}</p>

              <p className="text-[#888] text-[15px] leading-relaxed mb-5 max-w-3xl">
                {project.description}
              </p>

              <ul className="space-y-2 max-w-3xl">
                {project.points.map((point, j) => (
                  <li key={j} className="text-sm text-[#666] leading-relaxed pl-4 relative before:content-['—'] before:absolute before:left-0 before:text-[#333]">
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
