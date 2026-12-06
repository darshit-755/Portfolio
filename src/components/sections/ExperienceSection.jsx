import React from "react"

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20 border-b border-[#e7e5e4]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-3">
            <h2 className="text-xs font-mono uppercase tracking-widest text-[#78716c]">
              Experience & Education
            </h2>
          </div>

          <div className="md:col-span-9 divide-y divide-[#e7e5e4] border-t border-b border-[#e7e5e4]">
            {/* ZepoteQ */}
            <div className="py-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <h3 className="text-xl font-serif text-[#141413]">MERN Stack Developer Intern</h3>
                <span className="font-mono text-xs text-[#78716c]">July 2026 — Present</span>
              </div>
              <p className="text-[14px] font-medium text-[#57534e] mb-4">ZepoteQ · Ahmedabad, Gujarat</p>
              <ul className="space-y-2.5 text-[14px] text-[#57534e] leading-relaxed list-disc pl-4 max-w-2xl">
                <li>
                  Contribute to ZepoSuite, a multi-module ERP, improving existing workflows and developing the Inventory and Service Report modules with React.js, Node.js, Express.js, and MongoDB.
                </li>
                <li>
                  Build CRM capabilities using Baileys, allowing tenants to connect their own WhatsApp accounts, exchange reminders, and handle customer conversations in an inbox; use Redis for caching and IndiaMART lead synchronization.
                </li>
                <li>
                  Also contribute to ZepoManage, a subscription-management SaaS, working on subscription operations, Razorpay payment workflows, and automated customer notifications.
                </li>
              </ul>
            </div>

            {/* UMID Infotech */}
            <div className="py-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <h3 className="text-xl font-serif text-[#141413]">MERN Stack Developer Intern</h3>
                <span className="font-mono text-xs text-[#78716c]">Jan 2026 — Apr 2026</span>
              </div>
              <p className="text-[14px] font-medium text-[#57534e] mb-4">UMID Infotech · Remote</p>
              <ul className="space-y-2.5 text-[14px] text-[#57534e] leading-relaxed list-disc pl-4 max-w-2xl">
                <li>
                  Developed a multi-tenant e-learning platform with four role-based portals (Super Admin, Tenant, Tutor, Student) and tenant-scoped data isolation.
                </li>
                <li>
                  Built 70+ REST API endpoints and secured 60+ routes using JWT authentication and RBAC; integrated Google OAuth 2.0, password reset, scheduled email reminders, and reusable React components.
                </li>
              </ul>
            </div>

            {/* Education */}
            <div className="py-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-1">
                <h3 className="text-xl font-serif text-[#141413]">B.E. in Computer Engineering</h3>
                <span className="font-mono text-xs text-[#78716c]">2022 — 2026</span>
              </div>
              <p className="text-[14px] font-medium text-[#57534e] mb-2">
                Government Engineering College, Rajkot – GTU (CGPA: 7.72 / 10)
              </p>
              <p className="text-[14px] text-[#57534e] leading-relaxed max-w-2xl">
                Coursework: Data Structures, Algorithms, Database Management, Object-Oriented Programming, Web Technologies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
