import React from "react"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    title: "ZepoManage – Subscription Management SaaS",
    description:
      "Developed Super Admin, internal staff, and client organization portals backed by 15 MongoDB models and 38 REST API endpoints. Implemented a three-phase dunning engine with Node-cron and MongoDB-backed distributed locking, Razorpay checkout with HMAC-SHA256 webhook verification, PDFKit invoices, WhatsApp notifications, and Socket.io updates.",
    tech: "MERN · Razorpay · Socket.io · Node-cron · PDFKit",
    link: "https://github.com/darshit-755",
    linkText: "View Code",
  },
  {
    title: "Multi-Tenant E-Learning Platform",
    description:
      "Built four role-specific portals (Super Admin, Tenant, Tutor, Student) for batch and class management, attendance, study materials, doubt management, and tutor-student communication with tenant-level data isolation. Deployed on an Oracle Cloud VPS using Ubuntu, Nginx reverse proxy, PM2, MongoDB Atlas, custom domain, and HTTPS with Certbot.",
    tech: "React.js · Node.js · Express.js · MongoDB · JWT",
    link: "https://elearning.darshitparmar.me/",
    linkText: "Live Demo",
  },
  {
    title: "ZepoSuite – Multi-Module ERP Platform",
    description:
      "Enhanced an existing ERP platform by resolving functionality issues and developing the Inventory and Service Report modules for business operations. Implemented tenant-connected WhatsApp CRM workflows using Baileys for messaging, reminders, and inbox conversations, alongside Redis caching and IndiaMART lead retrieval and synchronization.",
    tech: "MERN · Redis · Baileys · IndiaMART API",
    link: null,
    linkText: "Company Project",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 border-b border-[#e7e5e4]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#78716c]">
              Selected Work
            </h2>
          </div>

          <div className="md:col-span-9 divide-y divide-[#e7e5e4] border-t border-b border-[#e7e5e4]">
            {projects.map((project, index) => (
              <article key={index} className="py-10 first:pt-8 last:pb-8">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-3">
                  <h3 className="text-2xl font-serif text-[#141413]">
                    {project.title}
                  </h3>
                  {project.link ? (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#15803d] hover:border-[#15803d] transition-colors shrink-0 w-fit"
                    >
                      {project.linkText} <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="text-xs font-mono text-[#78716c] shrink-0">
                      {project.linkText}
                    </span>
                  )}
                </div>

                <p className="text-[14px] text-[#57534e] leading-relaxed mb-4 max-w-2xl">
                  {project.description}
                </p>

                <p className="font-mono text-xs text-[#78716c]">
                  {project.tech}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
